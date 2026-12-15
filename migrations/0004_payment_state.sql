-- Payment state the webhook needs to be safe to replay.
--
-- `emailed_at` is set once the receipt email with the report link has gone
-- out. It used to be implied by `paid_at`, so a failed send was never retried;
-- now a later delivery sends it while it is still NULL.
--
-- `refunded_at` is set by a full refund. `paid_at` is left as it was, so a
-- late or repeated `order.paid` cannot grant the report again.
--
-- `lookbook_generated` counts every picture a purchase has started, retries and
-- remakes included. It only ever goes up (or back down for a failed picture),
-- so deleting the pictures does not hand out a fresh allowance.

ALTER TABLE results ADD COLUMN emailed_at TEXT;
ALTER TABLE results ADD COLUMN refunded_at TEXT;
ALTER TABLE results ADD COLUMN lookbook_generated INTEGER NOT NULL DEFAULT 0;

-- Buyers paid before this migration were emailed (or never will be); a
-- redelivered old event must not email them again.
UPDATE results SET emailed_at = paid_at WHERE paid_at IS NOT NULL;

-- Pictures already made count against the new allowance.
UPDATE results SET lookbook_generated = (
  SELECT COUNT(*) FROM lookbook_images WHERE lookbook_images.token = results.token
) WHERE token IN (SELECT token FROM lookbook_images);

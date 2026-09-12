/**
 * INTENTIONAL PLANTED BUG (HLN-101 / Step 5): the default export column set
 * includes sensitive bank columns. The workshop (HLN-101) adds column
 * selection with these excluded by default. Do not fix here.
 */
export const DEFAULT_EXPORT_COLUMNS: string[] = [
  "id",
  "property_id",
  "lease_id",
  "amount_cents",
  "status",
  "paid_at",
  "bank_account_last4",
  "routing_number",
];

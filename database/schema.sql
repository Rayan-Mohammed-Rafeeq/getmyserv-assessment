BEGIN;

CREATE TABLE providers (
  id integer PRIMARY KEY CHECK (id > 0),
  name text NOT NULL CHECK (btrim(name) <> ''),
  category text NOT NULL CHECK (btrim(category) <> ''),
  city text NOT NULL CHECK (btrim(city) <> ''),
  description text NOT NULL CHECK (btrim(description) <> '')
);

INSERT INTO providers (id, name, category, city, description)
VALUES
  (1, 'Cedarstack IT', 'IT Services', 'Dubai', 'Managed IT support, cloud migrations, and endpoint security for growing teams.'),
  (2, 'Bayline Accounting', 'Accounting', 'Abu Dhabi', 'Bookkeeping, VAT filing, and monthly reporting for small and mid-sized businesses.'),
  (3, 'Harborpoint Legal', 'Legal', 'Dubai', 'Commercial contract reviews and corporate advisory for UAE businesses.'),
  (4, 'Duneform Digital', 'Digital Marketing', 'Sharjah', 'Search, paid campaigns, and content strategy for brands building a local presence.'),
  (5, 'Saffron Bridge Consulting', 'Business Consulting', 'Abu Dhabi', 'Market entry research, operating plans, and practical advice for expanding teams.'),
  (6, 'Juniper Systems', 'IT Services', 'Sharjah', 'Network setup, Microsoft 365 administration, and on-demand technical support.'),
  (7, 'Marlin Ledger', 'Accounting', 'Ajman', 'Payroll, reconciliations, and cash flow reporting for independent businesses.'),
  (8, 'Meridian Pearl Legal', 'Legal', 'Abu Dhabi', 'Corporate structuring, licensing guidance, and day-to-day commercial legal support.'),
  (9, 'Aster Current Media', 'Digital Marketing', 'Dubai', 'Brand positioning, campaign measurement, and creative for customer acquisition.'),
  (10, 'Copperline Advisory', 'Business Consulting', 'Dubai', 'Process improvement and growth planning for owner-led businesses and teams.');

COMMIT;

SELECT city, COUNT(*) AS provider_count
FROM providers
GROUP BY city
ORDER BY provider_count DESC, city ASC;

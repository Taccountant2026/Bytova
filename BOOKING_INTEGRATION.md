# Appointment routing

The public booking page reads prices, durations and service keys from `site.config.json`. Customers can choose an appointment with JavaScript disabled and can email hello@bytova.co.uk about any service.

| Appointment | Price and duration | Owner-controlled route key |
| --- | --- | --- |
| Remote Tech Help | £25 for 30 minutes | remote-help |
| Setup & Getting Started | £35 for 60 minutes | setup |
| Computer Care & Safety Check | £29 for 60 minutes | care |

## Adjust availability

Use the operating mode and capacity controls in the Bytova owner dashboard. The public links go to the portal’s `/book-service?service=…` route. It decides whether to open the calendar, accept a written request or direct a customer to existing support. No site rebuild is needed for mode changes. Computer Care is the only appointment configured for the direct calendar. A written request creates no booking or payment commitment.

For a website-wide email fallback, disable either `launch.onlineBookingEnabled` or `launch.calendarAvailabilityVerified` and publish the site. These flags control link availability and do not certify that a payment has settled.

## Verify and recover

Open the booking page with each public service selected. Check the displayed total, next destination and service-specific email link. Repeat with JavaScript disabled. When direct booking is open, the Computer Care handoff should reach the agreed Calendly event. In restricted operation, check the destination before offering a time. Never submit a live charge to test routing.

The scheduled **Public service health** workflow checks the public site and the portal. A failing run identifies the affected URL or check. Follow the run in GitHub Actions and enable failed-workflow notifications for the account responsible for operations. Compare the latest Pages deployment with the last successful one and inspect the owner dashboard for provider incidents. For a faulty release, revert the responsible commit and allow Pages to rebuild. For an outage, handle requests through hello@bytova.co.uk and reconcile existing bookings and payments against provider records before retrying. Rerun the workflow after recovery.

## Deliver an attended session

Use the Zoho Assist procedure in [the operator runbook](REMOTE-HELP-OPERATIONS.md). Customers receive private joining details for an agreed appointment. The public safety page and booking descriptions contain instructions only.

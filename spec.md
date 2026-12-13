# SplitBill Pro Specification

## 1. Overview

SplitBill Pro is a privacy-first, no-login web application for splitting monthly household or shared-accommodation utility bills in India. The application calculates an equal per-person amount and creates UPI payment links for a configured payee.

## 2. Goals

- Let residents quickly calculate an equal split for a shared bill.
- Generate UPI-compatible payment links for every participating person.
- Support one-tap sharing and mobile payments.
- Avoid accounts, tracking, analytics, and persistent storage.
- Provide a responsive experience on mobile and desktop.

## 3. Target Users

- Students sharing an apartment or paying-guest (PG) accommodation.
- Residents of shared homes and co-living spaces.
- One designated tenant who collects payment for utility bills.

## 4. Core User Flow

1. The user opens the application.
2. The user enters:
   - Total bill amount.
   - Number of people splitting the bill.
   - UPI ID of the payee.
   - Optional bill name or description.
3. The application validates the inputs.
4. The application calculates the amount due per person.
5. The application displays the split and one or more UPI payment actions.
6. The user shares the page or payment links through supported device sharing methods.

## 5. Functional Requirements

### 5.1 Bill Input

- The application must provide fields for:
  - Bill amount.
  - Number of people.
  - UPI ID.
  - Optional bill title or description.
- Bill amount must be a positive numeric value.
- Number of people must be a positive integer.
- UPI ID must use a valid UPI identifier pattern, such as `name@bank`.
- The bill title or description must be optional and limited to a reasonable short length.

### 5.2 Split Calculation

- The default split is equal among all people.
- The application must calculate:
  - `per-person amount = total bill amount / number of people`
- Currency values must be represented in Indian Rupees (INR).
- Amounts must be calculated and displayed with two decimal places.
- The sum of the displayed split amounts must not visually exceed the entered total.
- If rounding creates a remainder, the remainder must be handled consistently and documented in the UI, with no silent extra charge.

### 5.3 UPI Payment Links

- The application must generate UPI deep links using the configured payee UPI ID.
- Generated links must include:
  - Payee UPI ID.
  - INR amount.
  - Transaction title or description, when provided.
- A visible **Pay Now** action must be provided for each generated payment link.
- Links must open in UPI apps or supported payment flows on mobile and desktop.
- The application must not initiate or confirm payments automatically.
- Payment confirmation and settlement remain between the payee and payer.

### 5.4 Sharing

- The application should use the Web Share API when available.
- It must provide a copy-link or copy-text fallback.
- Sharing must not include bill or UPI data in application-owned storage or analytics.
- Payment links must be generated in a way that is shareable through normal messaging channels.

### 5.5 Privacy

- No user account or login is required.
- No bill, UPI ID, or sharing data may be persisted by the application.
- No analytics or user tracking may be included.
- Browser history or externally shared links may remain outside application control.

## 6. Validation and Error Handling

- Invalid or incomplete required fields must show clear inline error messages.
- The calculated result must not be shown until all required inputs are valid.
- The application must prevent division by zero.
- The application must reject negative values, zero bill amounts, and non-integer participant counts.
- UPI IDs must be checked for format and shown with a clear error if invalid.
- Payment-link generation must fail safely and never construct a link with an invalid payee or amount.

## 7. User Interface Requirements

- The interface must be clean, simple, and mobile-first.
- The primary content must be reachable without registration or navigation away from the page.
- The bill input form must be the primary interaction.
- The split result must clearly show:
  - Total amount.
  - Number of people.
  - Per-person amount.
  - Payee UPI ID.
- Payment actions must use large, accessible touch targets.
- The interface must use an accessible contrast ratio and semantic HTML.
- Form inputs and buttons must support keyboard navigation.
- Loading, validation, and error states must be visually distinct.

## 8. Responsive Behavior

- The layout must work on common mobile screen sizes, tablets, and desktops.
- The layout must remain usable when JavaScript or device sharing APIs are unavailable.
- UPI deep links must preserve their intended behavior across supported browsers and applications.

## 9. Non-Functional Requirements

- Initial page interaction should be available as soon as practical on a normal mobile connection.
- Core calculations must be deterministic and perform locally in the browser.
- The application must not depend on a backend service for splitting or link generation.
- The application should avoid storing sensitive values in cookies, local storage, session storage, or server logs.
- The application should be deployable as a static or server-rendered Next.js application.

## 10. Recommended Architecture

- Framework: Next.js.
- UI: React and TypeScript.
- Styling: Tailwind CSS.
- Components: Radix UI and project-local reusable components.
- Package manager: pnpm.
- No database or backend API is required for the MVP.

## 11. Acceptance Criteria

- A user can enter a total bill, participant count, and UPI ID.
- A positive INR amount is split correctly by the entered participant count.
- Invalid input produces a clear message and no payment link.
- A valid input produces a per-person amount and UPI-compatible Pay Now action.
- The result can be shared or copied using the device's available sharing methods.
- The application works without account creation or login.
- The application does not write bill or UPI data to persistent storage.
- The application is usable on mobile and desktop viewports.
- The production build completes successfully.

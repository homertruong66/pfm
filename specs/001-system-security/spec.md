# Feature: System Security

> **Prefix:** `SS`
> **SRS:** [SRS.md §7.1](../../SRS.md#71-system-security-ss)
> **Created:** 2026-10-10 · **Updated:** 2026-12-09

---

## Overview

System Security keeps each Family's financial data private on the multi-tenant FFM service. Every `ADMIN`, `PARENT` and `CHILD` proves who they are with an email and password before the System shows any screen or action, and then sees only what their Role, their Family and the Family's access rules permit (SRS BR-24, BR-25). This feature starts with Login, the entry point to every protected part of the System.

### Business Flows

- Main Business Flow — End-to-End Family Journey, step 4 "The ADMIN logs in…" and step 5 "M1 logs into the System" ([SRS.md §6.1](../../SRS.md#61-main-business-flow--end-to-end-family-journey))
- Supporting BF — Account Access and Recovery, step 2 "The User logs in and logs out" ([SRS.md §6.2](../../SRS.md#62-supporting-bf--account-access-and-recovery))

---

## SS-US-01: Login (ADMIN, PARENT, CHILD)

> **Feature group:** 7.1 System Security

**As a/an** `ADMIN`, `PARENT`, or `CHILD`, **I want to** log in to the System with my email and password **so that** I can securely access my own account and the data/actions permitted to my Role.

### Acceptance Criteria

- **AC-01 — Successful login:**  
  **Given** an active User account with a verified email address, in a Family that is not suspended,  
  **When** the User submits the correct email and password,  
  **Then** the System signs the User in and takes the User to their home screen.
- **AC-02 — ADMIN access:**  
  **Given** the User of the Platform Family with the `ADMIN` Role,  
  **When** the ADMIN logs in,  
  **Then** the ADMIN can reach the platform administration screens and actions,  
    &nbsp;&nbsp;**and** sees a customer Family's operational information and its Users' account information only, never its financial information (BR-24).
- **AC-03 — Family Member access:**  
  **Given** a User with the `PARENT` or `CHILD` Role in a customer Family,  
  **When** the User logs in,  
  **Then** the User can reach only the screens and actions permitted to their Role,  
    &nbsp;&nbsp;**and** sees only their own Family's data, limited by the personal/shared access rules (BR-24, BR-25),  
    &nbsp;&nbsp;**and** sees no platform administration.
- **AC-04 — Wrong password rejected:**  
  **Given** an active User account,  
  **When** the User submits the registered email with an incorrect password,  
  **Then** the System does not sign the User in and shows the error "Email or password is incorrect",  
    &nbsp;&nbsp;**and** the form keeps the email entered and clears the password.
- **AC-05 — Unknown email rejected:**  
  **Given** no User account exists for the entered email,  
  **When** the visitor submits that email with any password,  
  **Then** the System does not sign the visitor in and shows the same error "Email or password is incorrect" as AC-04, so the two cases cannot be told apart.
- **AC-06 — Unverified email rejected:**  
  **Given** a registered User account whose email address has not been verified,  
  **When** the User submits the correct email and password,  
  **Then** the System does not sign the User in and shows the error "Please verify your email address before signing in" (BR-21; SRS §4.4.1).
- **AC-07 — Suspended Family rejected:**  
  **Given** a User of a customer Family that the ADMIN has suspended,  
  **When** the User submits the correct email and password,  
  **Then** the System does not sign the User in and shows the error "Your Family's account is suspended",  
    &nbsp;&nbsp;**and** all of the Family's data remains unchanged (BR-16).
- **AC-08 — Protected screens need login:**  
  **Given** a person who is not signed in,  
  **When** the person tries to open any protected screen,  
  **Then** the System shows the login screen instead,  
    &nbsp;&nbsp;**and** no financial data is revealed.

### Edge Cases

- **EC-01 — Empty/null state:**  
  **Given** the login form,  
  **When** the User submits it with the email blank (or only spaces), or the password blank,  
  **Then** no sign-in is attempted,  
    &nbsp;&nbsp;**and** the form shows "Email is required" and/or "Password is required" next to each missing field.
- **EC-02 — Email capitalization and spaces:**  
  **Given** a User account registered with the email `homer@example.com`,  
  **When** the User submits `  HOMER@Example.com  ` (different capitalization, surrounding spaces) with the correct password,  
  **Then** the User is signed in.
- **EC-03 — Password compared exactly:**  
  **Given** a User account whose password is `Secret123`,  
  **When** the User submits the password `secret123` or ` Secret123 ` (different capitalization, added leading/trailing spaces),  
  **Then** the System does not sign the User in and shows the error "Email or password is incorrect".
- **EC-04 — Concurrency (2 devices):**  
  **Given** one active User account,  
  **When** the same User logs in from two devices at the same time with the correct credentials,  
  **Then** both sign-ins succeed independently,  
    &nbsp;&nbsp;**and** neither sign-in ends the other.
- **EC-05 — Access control (removed Member):**  
  **Given** a Member who has been removed from their Family, so their User account was deleted (BR-23),  
  **When** that person submits their former email and password,  
  **Then** the System does not sign them in and shows the error "Email or password is incorrect", as for an unknown email (AC-05).
- **EC-06 — Dependency timeout/partial failure:**  
  **Given** the System cannot read its stored User accounts (slow or unavailable),  
  **When** the User submits the correct credentials,  
  **Then** no sign-in happens and the message "Sign-in is temporarily unavailable. Please try again." is shown,  
    &nbsp;&nbsp;**and** the form stays usable for a retry.
- **EC-07 — Non-English password:**  
  **Given** a User account whose password contains non-English characters (for example Vietnamese diacritics),  
  **When** the User submits that exact password with the correct email,  
  **Then** the User is signed in.
- **EC-08 — Repeated failed attempts:**  
  **Given** an active User account,  
  **When** the User submits wrong credentials several times in a row and then submits the correct ones,  
  **Then** the User is signed in, because no lockout applies in this release (assumption — see Scope Boundary).

<!-- Edge Case category scan (7 mandatory categories):
     empty/null → EC-01; boundary values → EC-02, EC-03; concurrency → EC-04; access control → EC-05
     (Role and Tenant limits are AC-02/AC-03); dependency timeout → EC-06; multi-language/currency →
     EC-07 (language only: Login handles no monetary amounts, so the currency half is N/A);
     AI service error → N/A: Login uses no AI service, so there is nothing to fail or return garbage. -->

---

## Scope Boundary

### Out of Scope

- Logout — covered by SS-US-02.
- Recovering account access (forgotten password) — covered by SS-US-03.
- Registering an account and verifying the email address — covered by UM-US-01 and UM-US-06; joining through an Invitation — covered by MM-US-08.
- Changing a password — covered by UM-US-07.
- Multi-factor sign-in and social sign-in — not required by the SRS.
- Account lockout after repeated failed attempts — the SRS has no lockout rule, so none is assumed (**assumption to confirm with the BA**; EC-08 would change if lockout is added).

### Dependencies

| Type | Name | Nature | Risk if unavailable |
|---|---|---|---|
| Upstream | First-time platform setup: Platform Family and its ADMIN (BR-32, RUNBOOK §9) | The ADMIN account must exist before the ADMIN can log in | No one can administer the platform |
| Upstream | UM-US-01 Register an FFM Account, UM-US-06 Verify My Email Address (BR-21) | Customer Family accounts must exist and be verified before their Users can log in; sets the unverified state AC-06 relies on | No Family Member can sign in |
| Upstream | MM-US-08 Accept an Invitation | Creates the accounts of Members who join an existing Family | Invited Members cannot sign in |
| Upstream | FM-US-08 Suspend a Family, FM-US-09 Reactivate a Family (BR-16) | Sets and clears the suspended state AC-07 relies on | Suspended Families could not be told apart from active ones |
| Upstream | MM-US-06 Remove a Member (BR-23) | Deletes the User whose login EC-05 rejects | — (EC-05 behaves like AC-05) |
| Downstream | Every protected feature | Each requires a signed-in User | Protected screens stay unreachable |

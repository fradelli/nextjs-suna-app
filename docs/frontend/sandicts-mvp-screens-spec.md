---
title: Sandicts MVP Screens Specification
doc-type: frontend-screens-spec
role: working-draft
priority: high
canonical: docs/frontend/sandicts-mvp-screens-spec.md
related:
  - fradelli/playbook:docs/product/sandicts-mvp-functional-spec.md
  - fradelli/playbook:docs/product/sandicts-mvp-scope.md
  - docs/frontend/sandicts-frontend-context.md
  - docs/frontend/sandicts-frontend-planning.md
  - docs/frontend/sandicts-expired-session-experience.md
  - docs/frontend/sandicts-post-login-routing.md
  - docs/frontend/sandicts-google-one-tap-experience.md
scope: frontend, figma, ux, mvp, screens, flows
read-when:
  - designing MVP screens in Figma
  - defining the UX of the MVP flows
  - creating frontend tasks in the playbook
  - checking whether a screen covers the MVP rules
do-not-read-when:
  - implementing a backend rule without visual impact
  - changing infrastructure, CI, or the logger
---

# Sandicts MVP Screens Specification

## Purpose

This document describes the Sandicts MVP screens to guide:

- creation of screens in Figma
- definition of frontend flows
- creation of tasks in the playbook
- validation of backend dependencies
- product conversations before implementation

It is based on `fradelli/playbook:docs/product/sandicts-mvp-functional-spec.md`.

## How To Use This Document

For each screen, validate:

- who uses it
- which problem the screen solves
- which data appears
- which actions exist
- which states need to be designed
- which business rules appear in the experience
- which backend APIs or modules the screen depends on

This document is still a draft. It must be extended as the screens are designed
in Figma.

## MVP UX Principles

### Product

- Sandicts must feel like a sand sports community and marketplace.
- The MVP must prioritize finding courts, booking time slots, and playing with
  other people.
- Sports progression and an athlete visual identity may inspire the UI, but
  they must not become a complex flow in the MVP.
- The Organization needs a clear, simple, and fast operational experience.

### Interface

- Availability, reservation, payment, and match states must be visible.
- The user must understand the next step without depending on long text.
- Reservation and match-joining flows must be short.
- Organization screens must be denser and more operational.
- Player screens may carry more brand energy, but without getting in the way of
  the task.

### Errors And States

Every area of the app must account for:

- loading
- empty
- generic error
- validation error
- business rule blocking an action
- expired session
- forbidden access
- resource not found

## App Areas

### Public Area

Objective:

- allow quick entry into Sandicts
- explain the minimum the user needs to get access
- not block the user with a long registration

Screens:

- Entry / Sign-in
- Expired session
- Authentication error

### Player Area

Objective:

- help the player find courts
- request reservations
- take part in open matches
- keep a minimal profile for filters and matching

Screens:

- Player home
- Profile onboarding
- Edit profile
- Court discovery
- Court details
- Request reservation
- Reservation status/details
- Reservation history
- Open match list
- Open match details
- Create open match

### Organization Area

Objective:

- help the Organization register its offer
- manage courts and availability
- follow reservations and payments

Screens:

- Organization setup
- Organization dashboard
- Court list
- Create/edit court
- Availability calendar
- Schedule by day
- Schedule by week
- Reservation details
- Pending payments
- Update manual payment

## Initial Route Map

The routes may still change after Figma and the frontend architecture decision.

Public routes:

- `/sign-in`

Player routes:

- `/app`
- `/app/onboarding`
- `/app/profile`
- `/app/discovery`
- `/app/courts/[courtId]`
- `/app/reservations`
- `/app/reservations/[reservationId]`
- `/app/open-matches`
- `/app/open-matches/[matchId]`
- `/app/open-matches/new`

Organization routes:

- `/organizations/:organizationSlug`
- `/organizations/:organizationSlug/profile`
- `/organizations/:organizationSlug/courts`
- `/organizations/:organizationSlug/courts/new`
- `/organizations/:organizationSlug/courts/[courtId]`
- `/organizations/:organizationSlug/calendar/configuration`
- `/organizations/:organizationSlug/calendar`
- `/organizations/:organizationSlug/reservations/[reservationId]`
- `/organizations/:organizationSlug/payments`

## Public Screens

### Screen: Entry / Sign-In

Suggested route:

- `/sign-in`

Users:

- visitor
- user with an expired session
- signed-out user

Objective:

- allow entry with Google Sign-In or Google One Tap
- create or recover the internal Sandicts session
- avoid registration friction
- recover an expired session without losing an authorized internal destination

Main content:

- Sandicts brand
- short entry headline
- official Google button represented by the provider integration slot
- persistent contextual notice when the session expired or sign-in failed
- safe way back to discovery

Layout direction:

- use a dedicated page at `/sign-in` inside the Public shell
- use one column on mobile and a two-column composition on expanded desktop
- restrict the authentication card to a reading and control width
- do not visually reproduce the One Tap prompt inside the layout
- keep the explicit fallback available regardless of the prompt

Actions:

- start sign-in with Google
- accept Google One Tap
- restart sign-in when recovery requires a new interaction
- retry only the session check when that read fails
- return to a safe public area

States:

- checking session
- loading the Google script
- button available
- One Tap requested
- One Tap fallback
- One Tap not supported
- webview not supported
- sign-in in progress
- sign-in canceled
- invalid Google credential
- provider unavailable
- access service unavailable
- external identity conflict
- attempt limit
- authentication forbidden
- expired session
- temporary failure while checking the session
- user already authenticated
- unauthorized internal destination
- handoff to Player onboarding
- context selector
- no context available

Rules:

- do not show a password form as the default MVP path
- do not request Google Calendar scopes
- do not expose technical details of the provider
- keep the explicit Google button available at `/sign-in`
- allow One Tap only on `/`, `/discovery`, and `/sign-in`, on the first eligible
  route visited per tab
- do not mount One Tap inside protected layouts
- use the explicit fallback on iOS, Safari/ITP, Firefox, and webviews
- treat a One Tap skip or dismiss as a silent fallback, not as an error
- show neutral feedback when the user cancels the explicit Google sign-in
- follow the suppression, persistence, privacy, and browser restrictions in
  `docs/frontend/sandicts-google-one-tap-experience.md`
- Google Sign-In, One Tap, and magic link consumption must hydrate the same
  session and use the same post-login resolver
- passive refresh keeps a regular public route, checks the protected route
  itself, and runs the resolver when the current route is `/sign-in`
- follow the precedence, `returnTo`, contexts, and profile gate in
  `docs/frontend/sandicts-post-login-routing.md`
- map `validation_error`, `invalid_google_credential`,
  `account_auth_forbidden`, `external_identity_conflict`, `rate_limited`,
  network failures, and `internal_error` to semantically distinct states
- never automatically repeat a command whose result is unknown
- follow the layout, copy, actions, and states in
  `docs/frontend/prototypes/auth-sign-in/README.md`
- follow the magic link entry, sending, resending, verification, and recovery in
  `docs/frontend/prototypes/auth-magic-link/README.md`

Backend dependencies:

- `POST /auth/google/sign-in`
- `POST /auth/magic-link/request`
- `POST /auth/magic-link/consume`
- current session endpoint
- CORS/cookies policy

Prototype reference:

- `docs/frontend/prototypes/auth-sign-in/index.html`
- `docs/frontend/prototypes/auth-sign-in/README.md`
- `docs/frontend/prototypes/auth-magic-link/index.html`
- `docs/frontend/prototypes/auth-magic-link/README.md`

### Screen: Magic Link

Routes:

- request and confirmation inside `/sign-in`
- consumption at `/sign-in/magic-link`

Users:

- visitor
- user recovering an expired session
- person who opened a valid, invalid, expired, used, or superseded link

Objective:

- allow entry by email without a password
- confirm the request without revealing the existence or state of an account
- guide resending and recovery
- consume the token once and delegate the destination to the post-login resolver

Main content:

- Google first as the explicit method already selected
- neutral divider `ou continue por e-mail`
- field `E-mail`
- action `Enviar link`
- generic confirmation without repeating the address
- specific boundaries for request and consumption failures

Actions:

- send link
- correct or change the email
- resend after the local cooldown
- use Google when safe
- request a new link
- manually retry a recoverable operation
- return to a public area

Request states:

- regular entry
- entry with an expired session notice
- invalid email
- sending in progress
- confirmation and local cooldown
- resend available
- resend in progress
- `rate_limited`
- `email_delivery_unavailable`
- network failure, timeout, or `internal_error`

Consumption states:

- verification in progress
- `invalid_magic_link_token`
- `magic_link_expired`
- `magic_link_already_used`
- `magic_link_superseded`
- `rate_limited`
- `account_auth_forbidden`
- network failure, timeout, or `internal_error`
- session created and post-login handoff

API mapping:

| Endpoint | Result | State |
| --- | --- | --- |
| request | `202` | confirmation and cooldown |
| request | `400 validation_error` | invalid email |
| request | `429 rate_limited` | request limit |
| request | `503 email_delivery_unavailable` | delivery unavailable |
| request | `500 internal_error` or network failure | delivery not confirmed |
| consume | `200` | regular session and post-login resolver |
| consume | `400 validation_error` or `401 invalid_magic_link_token` | invalid link |
| consume | `403 account_auth_forbidden` | authentication forbidden boundary |
| consume | `409 magic_link_already_used` | link already used |
| consume | `409 magic_link_superseded` | superseded link |
| consume | `410 magic_link_expired` | expired link |
| consume | `429 rate_limited` | verification limit |
| consume | `500 internal_error` or network failure | verification interrupted |

Rules:

- do not repeat the email in the confirmation, URL, storage, analytics, or logs
- do not reveal whether an account exists, was created, is blocked, or has access
- keep only a local 60-second cooldown against accidental resending
- do not show an authoritative countdown for `429` without a contractual signal
- explain that a new request replaces earlier active links
- remove the token from the URL with replace before the consume and keep it only
  in transient memory
- never mount One Tap on the consumption route
- do not automatically repeat a request or consume with an unknown result
- do not call an expired link an expired session
- do not expose the provider, payload, raw message, request ID, account ID, or
  session ID
- hydrate the same session used by Google and delegate the destination to
  `docs/frontend/sandicts-post-login-routing.md`
- follow `docs/frontend/prototypes/auth-magic-link/README.md`

Prototype references:

- `docs/frontend/prototypes/auth-magic-link/index.html?state=email-entry`
- `docs/frontend/prototypes/auth-magic-link/index.html?state=sent-cooldown`
- `docs/frontend/prototypes/auth-magic-link/index.html?state=expired-link`
- `docs/frontend/prototypes/auth-magic-link/index.html?state=routing`

### Screen: Expired Session

Route:

- persistent state inside `/sign-in`

Users:

- previously authenticated user
- user whose established session had its refresh definitively rejected

Objective:

- explain that the session ended
- allow reauthentication and return only to an authorized destination

Main content:

- title `Sua sessão expirou`
- description
  `Entre novamente para continuar. Alterações não salvas não foram mantidas.`
- official Google button as the reauthentication action
- safe action `Ir para o início`

Actions:

- start sign-in with Google
- return to the home page

States:

- expired session detected on a protected route
- reauthentication in progress
- handoff to the post-login resolver

Rules:

- use replace navigation to reach `/sign-in`
- accept only an internal `returnTo` that is validated and authorized again
- do not persist or restore a form draft in the MVP
- do not use a toast, global modal, or dedicated route as the main treatment
- do not call a network failure, timeout, or `5xx` an expired session
- follow `docs/frontend/sandicts-expired-session-experience.md`

Backend dependencies:

- refresh/session endpoint
- documented terminal refresh rejections

Prototype reference:

- `docs/frontend/prototypes/auth-sign-in/index.html?state=session-expired`

### Screen: Authentication Error

Route:

- state inside `/sign-in`

Users:

- visitor
- user trying to sign in

Objective:

- show a sign-in failure safely
- offer the right recovery for each meaning

Main content:

- short title that describes the result
- one sentence of context without technical details
- one primary action only when recovery is safe
- a public escape route when useful

Actions:

- open a new Google interaction
- retry loading the provider
- wait before a new attempt when there is a rate limit
- use another account when authentication is forbidden
- return to a public area

States:

- explicit sign-in canceled
- `validation_error`
- `invalid_google_credential`
- `account_auth_forbidden`
- `external_identity_conflict`
- `rate_limited`
- network failure or timeout
- `internal_error`

Rules:

- do not expose the token, signature, issuer, audience, provider payload,
  internal identity linking, or raw API message
- do not treat `403` as expiration, retry, or refresh
- start a new interaction instead of automatically resubmitting an earlier
  credential
- keep the Google error separate from the future magic link states
- follow `docs/frontend/prototypes/auth-sign-in/README.md`

Prototype reference:

- `docs/frontend/prototypes/auth-sign-in/index.html?state=invalid-credential`
- `docs/frontend/prototypes/auth-sign-in/index.html?state=service-unavailable`
- `docs/frontend/prototypes/auth-sign-in/index.html?state=auth-forbidden`

## Player Screens

### Screen: Player Home

Suggested route:

- `/app`

Users:

- authenticated player with a complete profile

Objective:

- be the first useful screen after sign-in
- lead to discovery, reservations, and open matches

Main content:

- greeting
- CTA to find a court
- summary of upcoming reservations
- CTA to create or view open matches
- main sport and simple level

Actions:

- go to discovery
- view reservations
- view open matches
- create open match
- edit profile

States:

- loading home
- no upcoming reservations
- no suggested matches
- redirect to onboarding before rendering the home when the profile is `missing`
  or `incomplete`
- error loading data

Backend dependencies:

- current session
- player profile
- player reservations
- open matches/summary, if available

Notes for Figma:

- may take inspiration from the old dashboard, but without focusing on
  overall/card
- prioritize marketplace and community actions

### Screen: Profile Onboarding

Suggested route:

- `/app/onboarding`

Users:

- authenticated player with an incomplete profile

Objective:

- collect only the minimum needed to use the MVP

Main content:

- display name
- main sport
- simple level per sport
- onboarding progress indication if it is multi-step

Actions:

- choose sport
- choose level
- save profile

States:

- loading initial data
- saving
- validation error
- error saving
- success

Rules:

- the sport must be one of the MVP sports
- the level is self-declared
- do not require location, photo, bio, or advanced attributes
- `GET /players/me` defines `missing`, `incomplete`, or `complete`; the screen
  does not duplicate the list of required fields
- after saving, revalidate the profile and any safe and authorized Player
  continuation before navigating

Backend dependencies:

- `GET /sports`
- `GET /players/me`
- `PATCH /players/me`

Notes for Figma:

- design it as a quick flow
- avoid making it look like a bureaucratic registration
- make it clear that the level can be adjusted later

### Screen: Edit Profile

Suggested route:

- `/app/profile`

Users:

- authenticated player

Objective:

- allow adjustment of the basic MVP data

Main content:

- display name
- main sport
- level per sport

Actions:

- save changes
- cancel/go back

States:

- loading profile
- pending changes
- saving
- saved
- validation error
- error loading

Rules:

- do not include V2 fields such as bio, photo, nationality, playing side,
  overall, or fundamentals

Backend dependencies:

- `GET /players/me`
- `PATCH /players/me`
- `GET /sports`

Notes for Figma:

- may share components with onboarding

### Screen: Court Discovery

Suggested route:

- `/app/discovery`

Users:

- authenticated player
- visitor, only if public discovery is approved

Objective:

- allow finding available courts through simple filters

Main content:

- sport filter
- date/time filter
- price filter
- result list
- court/Organization cards

Actions:

- change filters
- open court details
- clear filters

States:

- initial state
- loading results
- no results
- error searching
- filters applied

Rules:

- do not use geolocation in the MVP
- show only active and bookable courts
- availability must reflect confirmed reservations

Backend dependencies:

- `GET /discovery/courts`

Notes for Figma:

- mobile must be the priority
- filters need to be quick and visible
- the card must show sport, price, availability, and Organization

### Screen: Court Details

Suggested route:

- `/app/courts/[courtId]`

Users:

- authenticated player
- visitor if public details are approved

Objective:

- show enough information to decide to book

Main content:

- court name
- Organization
- supported sports
- price
- simple rules
- available times
- CTA to request a reservation

Actions:

- choose a time
- request reservation
- return to results

States:

- loading details
- court not found
- court unavailable
- no available times
- slot selected

Rules:

- an inactive court must not appear as bookable
- price and rules must appear before the reservation

Backend dependencies:

- `GET /discovery/courts/:courtId`
- `GET /discovery/courts/:courtId/availability`

Notes for Figma:

- the details must reduce doubt before the reservation
- times need to be easy to tap on mobile

### Screen: Request Reservation

Suggested route:

- may be `/app/courts/[courtId]` with a step/modal or its own route

Users:

- authenticated player

Objective:

- review the data and confirm the reservation request

Main content:

- Organization
- court
- sport
- date
- start/end time
- price
- court rules
- expected status after the request

Actions:

- confirm request
- go back/change time

States:

- reviewing
- sending request
- success
- slot unavailable
- business rule error
- generic error

Rules:

- do not create a reservation for an unavailable slot
- do not create a reservation for an inactive court
- show a friendly error if someone booked first

Backend dependencies:

- `POST /reservations`

Notes for Figma:

- design a clear confirmation before the submit
- the player needs to understand that the Organization may still confirm

### Screen: Player Reservation Status / Details

Suggested route:

- `/app/reservations/[reservationId]`

Users:

- player who owns the reservation

Objective:

- show the status and next actions of the reservation

Main content:

- reservation status
- payment status
- court data
- date/time
- price
- rules or instructions
- allowed actions

Actions:

- cancel reservation, if allowed
- return to history
- view court

States:

- pending_payment
- confirmed
- canceled
- expired
- completed
- cancellation unavailable
- loading
- not found

Rules:

- a player sees only their own reservations
- cancellation depends on the cancellation window, still to be decided

Backend dependencies:

- player reservation details/history endpoint
- cancellation endpoint

Notes for Figma:

- the status needs to be the clearest element on the screen

### Screen: Reservation History

Suggested route:

- `/app/reservations`

Users:

- authenticated player

Objective:

- list the player's past and upcoming reservations

Main content:

- reservation list
- simple filters by status or period, if needed
- reservation and payment status

Actions:

- open reservation details
- go to discovery for a new reservation

States:

- loading
- no reservations
- error loading
- list with upcoming/past reservations

Backend dependencies:

- `GET /players/me/reservations`

Notes for Figma:

- the MVP may start without complex filters

### Screen: Open Match List

Suggested route:

- `/app/open-matches`

Users:

- authenticated player

Objective:

- allow finding open matches to join

Main content:

- match list
- sport filter
- level filter, if available
- spots status
- date/time/place

Actions:

- open details
- create match
- filter

States:

- loading
- no open matches
- error loading
- filters without results

Backend dependencies:

- `GET /open-matches`

Notes for Figma:

- the card must show the remaining spots clearly

### Screen: Open Match Details

Suggested route:

- `/app/open-matches/[matchId]`

Users:

- authenticated player

Objective:

- show the match data and allow joining/leaving/canceling

Main content:

- sport
- place
- date/time
- expected level
- participants
- remaining spots
- match status

Actions:

- join
- leave
- cancel, if the creator
- return to the list

States:

- open
- full
- canceled
- completed
- already participating
- joining blocked
- match not found

Rules:

- a player does not join twice
- a player does not join if the match is full, canceled, or completed
- the creator can cancel

Backend dependencies:

- `GET /open-matches/:matchId`
- `POST /open-matches/:matchId/participants`
- `DELETE /open-matches/:matchId/participants/me`
- `PATCH /open-matches/:matchId/cancel`

Notes for Figma:

- the main button changes with the state: join, leave, full, canceled

### Screen: Create Open Match

Suggested route:

- `/app/open-matches/new`

Users:

- authenticated player

Objective:

- allow a player to organize a simple match

Main content:

- sport
- place
- date
- time
- participant limit
- expected level

Actions:

- create match
- cancel/go back

States:

- empty form
- validation
- creating
- success
- error creating

Rules:

- the sport must be an MVP sport
- the participant limit must be valid
- the expected level is only an expectation

Backend dependencies:

- `POST /open-matches`
- `GET /sports`

Notes for Figma:

- the match place is an open decision: court/Organization, free text, or both

## Organization Screens

### Screen: Organization Setup

Suggested route:

- `/organizations/:organizationSlug/profile`

Users:

- authenticated user without an Organization profile

Objective:

- create a minimal Organization profile to start registering courts

Main content:

- Organization name
- type/category, if approved
- listing information
- operational contact
- textual location/address, if approved

Actions:

- save profile
- return to the player area

States:

- initial form
- saving
- validation error
- saved
- forbidden access

Rules:

- an Organization profile must exist before courts are created
- Organization data belongs to the authenticated user/Organization

Backend dependencies:

- `GET /Organizations/me`
- `POST /Organizations`
- `PATCH /Organizations/me`

Notes for Figma:

- it needs to be simple enough that the Organization does not abandon the setup

### Screen: Organization Dashboard

Suggested route:

- `/organizations/:organizationSlug`

Users:

- authenticated Organization with a created profile

Objective:

- give an initial operational view of the Organization

Main content:

- summary of the day's schedule
- number of courts
- pending/confirmed reservations
- pending payments
- shortcuts to courts, availability, schedule, and payments

Actions:

- create court
- open schedule
- open payments
- edit profile

States:

- no courts
- no availability
- no reservations today
- loading
- error loading

Backend dependencies:

- Organization profile
- court summary
- schedule summary
- payment summary

Notes for Figma:

- operational screen, denser and easy to scan
- avoid a very promotional look

### Screen: Court List

Suggested route:

- `/organizations/:organizationSlug/courts`

Users:

- authenticated Organization

Objective:

- manage the Organization's courts

Main content:

- court list
- active/inactive status
- supported sports
- summarized price

Actions:

- create new court
- open/edit court
- activate/deactivate

States:

- no courts
- loading
- error loading
- list with active/inactive courts

Backend dependencies:

- `GET /organizations/:organizationSlug/courts`
- court status endpoint

Notes for Figma:

- the empty state must guide the creation of the first court

### Screen: Create / Edit Court

Suggested route:

- `/organizations/:organizationSlug/courts/new`
- `/organizations/:organizationSlug/courts/[courtId]`

Users:

- authenticated Organization

Objective:

- create or change the data of a court

Main content:

- court name
- supported sports
- price
- simple rules
- active/inactive status

Actions:

- save
- cancel
- activate/deactivate

States:

- creating
- editing
- saving
- saved
- validation error
- forbidden access

Rules:

- a court must have at least one MVP sport
- an Organization does not edit another Organization's court
- an inactive court cannot be booked

Backend dependencies:

- `POST /organizations/:organizationSlug/courts`
- `PATCH /organizations/:organizationSlug/courts/:courtId`
- `PATCH /organizations/:organizationSlug/courts/:courtId/status`
- `GET /sports`

Notes for Figma:

- clearly distinguish saving content from changing the active/inactive status

### Screen: Availability Calendar

Suggested route:

- `/organizations/:organizationSlug/calendar/configuration`

Users:

- authenticated Organization

Objective:

- publish the available times of the courts

Main content:

- court selector
- calendar
- existing slots
- create time button
- time editor

Actions:

- choose court
- choose date
- create time
- edit time
- delete/deactivate time

States:

- no courts
- no times
- time selected
- creating/editing
- overlap error
- invalid time

Rules:

- availability references a court of the Organization
- invalid times are blocked
- availability must reflect confirmed reservations

Backend dependencies:

- `GET /organizations/:organizationSlug/calendar/configuration`
- `POST /organizations/:organizationSlug/calendar/configuration`
- `PATCH /organizations/:organizationSlug/calendar/configuration/:slotId`
- `DELETE /organizations/:organizationSlug/calendar/configuration/:slotId`

Notes for Figma:

- mobile may need a less dense version than the desktop calendar

### Screen: Schedule By Day

Suggested route:

- `/organizations/:organizationSlug/calendar`

Users:

- authenticated Organization

Objective:

- follow the day's operation

Main content:

- selected date
- list/timeline of times per court
- pending/confirmed reservations
- payment status

Actions:

- change date
- open reservation details
- go to availability

States:

- no schedule for the day
- loading
- error loading
- slots with and without a reservation

Backend dependencies:

- `GET /organizations/:organizationSlug/calendar`

Notes for Figma:

- this is a daily work screen and must be quick to scan

### Screen: Schedule By Week

Suggested route:

- may share `/organizations/:organizationSlug/calendar` with a week tab/segment

Users:

- authenticated Organization

Objective:

- give a weekly planning view

Main content:

- selected week
- days of the week
- summary per day/court
- reservations and availability

Actions:

- change week
- open day
- open reservation
- create availability

States:

- empty week
- loading
- error loading

Backend dependencies:

- `GET /organizations/:organizationSlug/calendar`

Notes for Figma:

- design responsiveness with care; the week can become dense on mobile

### Screen: Organization Reservation Details

Suggested route:

- `/organizations/:organizationSlug/reservations/[reservationId]`

Users:

- Organization that owns the reservation

Objective:

- allow reviewing and deciding on a reservation

Main content:

- player
- court
- sport
- date/time
- reservation status
- payment status
- price
- allowed actions

Actions:

- confirm reservation
- cancel reservation
- open payment
- return to schedule

States:

- pending_payment
- confirmed
- canceled
- expired
- completed
- action blocked
- forbidden access
- reservation not found

Rules:

- an Organization accesses only its own reservations
- confirmation must respect the payment state if the rule requires it
- a confirmed reservation blocks the time

Backend dependencies:

- `GET /organizations/:organizationSlug/reservations/:reservationId`
- `PATCH /organizations/:organizationSlug/reservations/:reservationId/confirm`
- `PATCH /organizations/:organizationSlug/reservations/:reservationId/cancel`

Notes for Figma:

- the confirm/cancel actions must be very clear

### Screen: Pending Payments

Suggested route:

- `/organizations/:organizationSlug/payments`

Users:

- authenticated Organization

Objective:

- follow reservations with a pending, overdue, or failed payment

Main content:

- payment list
- status
- amount
- related reservation
- player/court/date

Actions:

- open details
- update status manually
- filter by status, if needed

States:

- no pending payments
- loading
- error loading
- empty filtered list

Backend dependencies:

- `GET /organizations/:organizationSlug/payments`

Notes for Figma:

- the payment status needs to be easy to compare

### Screen: Update Manual Payment

Suggested route:

- may be a modal inside `/organizations/:organizationSlug/payments` or the reservation details

Users:

- authenticated Organization

Objective:

- allow a manual change of the payment status

Main content:

- current status
- new status
- amount
- related reservation
- confirmation of the action

Actions:

- mark as paid
- mark as failed
- mark as overdue
- cancel update

States:

- waiting for confirmation
- updating
- updated
- transition blocked
- error updating

Rules:

- an Organization does not update another Organization's payment
- a gateway is not needed in the MVP
- `refunded` must not appear without a refund flow

Backend dependencies:

- `PATCH /organizations/:organizationSlug/payments/:paymentId/status`

Notes for Figma:

- ask for confirmation when the change has operational impact

## Global Screens And States

### State: Loading

Objective:

- indicate that data is being fetched or an action is in progress

Use:

- lists
- details
- forms being saved
- auth

Notes for Figma:

- define a skeleton or compact loading
- avoid layout jumps when data loads

### State: Empty

Objective:

- guide the user when there is no data yet

Examples:

- player without reservations
- Organization without courts
- Organization without availability
- discovery without results
- empty open match list

Notes for Figma:

- each empty state must have a clear next action

### State: Forbidden Access

Objective:

- explain that the user does not have permission for that area or resource

Use:

- player trying to access Organization data without permission
- Organization trying to access another Organization's data

Notes for Figma:

- simple message
- safe action to return to the correct dashboard

### State: Not Found

Objective:

- handle a removed or nonexistent resource

Use:

- court not found
- reservation not found
- open match not found

Notes for Figma:

- do not expose private information about the existence of another Organization's data

### State: Business Rule Error

Objective:

- show that the action made sense but was blocked by a product rule

Examples:

- slot already booked
- match full
- player already joined the match
- cancellation outside the allowed window
- inactive court

Notes for Figma:

- the message must appear near the action
- allow a next step when one exists

## Recommended Order For Figma

1. Visual foundation: tokens, buttons, inputs, badges, cards, and base states
2. Auth: entry, error, expired session
3. Player: profile onboarding and home
4. Player: discovery, court details, and request reservation
5. Organization: setup, dashboard, and courts
6. Organization: availability and schedule
7. Reservations: player details and Organization details
8. Manual payments
9. Open matches
10. Mobile review of all main flows

## Product Decisions That Affect Screens

These decisions must be filled in as the Figma work evolves:

- does public discovery exist before sign-in?
- do player and Organization stay in the same app shell or in clearly separate areas?
- what is the main mobile navigation?
- which exact Organization profile fields enter the MVP?
- which exact location fields appear without geolocation?
- is an availability slot per court or per sport?
- is the price per court, per time, or per simple rule?
- what is the default duration of a reservation?
- what is the cancellation window?
- does an open match use a court/Organization, free text, or both as its place?
- which empty states need an illustration, and which can be only text/icon?

## Next Step

Use this document to design first:

1. entry screen
2. player profile onboarding
3. player home
4. court discovery
5. court details
6. reservation request
7. Organization setup
8. Organization dashboard
9. court list/creation

After that, review the open decisions and turn the approved flows into detailed
frontend, backend, and integration issues in the playbook.

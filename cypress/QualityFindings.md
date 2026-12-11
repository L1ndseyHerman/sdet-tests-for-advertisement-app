# Here's my list of quality findings:

## 1: Start Date/End Date flip

### Description

This is a functional bug where, if you edit a campaign on the edit form,
upon clicking the "SAVE CAMPAIGN" button, the start date and the end date flip!

### Steps to reproduce

1: Log in and click on any campaign, for example, Campaign 1.
2: Don't change anything on the edit campaign form, just click the "SAVE CAMPAIGN" button
right away
3: Notice that the submit works without any errors, such as "End date must be on or after start date."
4: Once the campaigns table loads again, look at the row you just edited and notice the dates are flipped! For example, if they were "2026-12-11" and "2026-12-23", they will now be
"2026-12-23" and "2026-12-11"!

### Expected behavior

The start date will stay "2026-12-11" and the end date will stay "2026-12-23".

### Actual behavior

The start date becomes "2026-12-23" and the end date becomes "2026-12-11".

### Severity

I'd say High, this seems like it could cause a campaign to instantly stop running!

### Note

I tracked this bug down to lines 223 and 224 of mock-db.ts :) It's saying if the endDate exists
to save it as the startDate, and vice-versa.

## 2: Timezones on table vs create/edit

### Description

This is a functional bug where timezones aren't consistent accross the app. The create
and edit campaign forms seem to be in the user's timezone (EST for my laptop),
while the campaigns table seems to be in UTC.

## Steps to reproduce

1: Wait to test this until a time of day that is today in EST but tomorrow in UTC,
so 7PM or later (I noticed this around 10:30PM).
2: Create a new campaign and notice that the on the creation form,
the date matches your date, for example, if you laptop says 12/09/2026, then the startDate is the 9th and the endDate is the 10th.
3: Press the button to create it, and notice on the table, the startDate is the 10th
and the endDate is the 11th.
4: Click on the campaign to go to the edit form. Notice the startDate is the 9th
and the endDate is the 10th.

### Expected behavior

I'd assume we'd want all these in the user's timezone? Or if we do want them all in UTC
that's fine, but whatever timezone we pick should stay consistent throughout the app.

### Actual behavior

Timezones are not consistent throughout the app.

### Severity

It depends if it's just a UI bug or if campaigns are running at the wrong time.
For example, if a user expects their campaign to run at 8PM Prime Time but it's actually
running at 1 in the morning, that's a huge problem! But if it's just being displayed
wrong on some web pages but running at the right time then that's not as bad...
I'd say High though just in case it's high.

## 3: Can type “1000” for the country and “United States” for the budget

### Description

There are many fields on the form component for creating and editing campaigns that accept
data they shouldn't. For example, you can type in any type of string like "1000" for the
country, and non-monitary values like "United States" for the budget.

### Steps to reproduce

Try the values in the description.

### Expected behavior

Budget is an input of type number, and the country input could maybe be a dropdown
with a list of real countries, etc.

### Actual behavior

Bad values allowed

### Severity

I'm not sure because I don't think people would actually type letters for a budget amount.
For the country though, I could see someone typoing like "Uniited States" with 2 i's
or something if they're not paying attention. I'm curious what would happen if they did.
Do campaigns get sent to a person or a database? For example, would the campaign data
get emailed to someone at JamLoop to review? If so, the human setting up the campaign
could figure out they meant United States with one i and fix it for them. But if it's
going straight to a database with a list of countries where
"Uniited States" !== "United States"
and the campaign never gets created because of that, then that's a huge problem!
Especially if there is no error message to let the user know something went wrong!
I'm going to say High severity just-in-case it is.

## 4: Can submit campaign edits mult times since button doesn’t disable

### Description

Can submit campaign edits mult times since button doesn’t disable

### Steps to reproduce

1: Click on any campaign to go to its edit form
2: Change some things or don't, it doesn't matter
3: Click the "SAVE CAMPAIGN" button, then click it again as many times as you like.
4: Notice that unlike the Login form and the Create form, the button on the Edit form
never disables with a loading spinner to prevent additional clicks

### Expected behavior

The button should disable with a loading spinner after the first click

### Actual behavior

It does not

### Severity

If this were the creation form I'd be very concerned about more than 1 of the same campaign
being created and perhaps costing that company money! Since this is just the edit form
though and it's just kind of setting something to itself multiple times, I'm not as
worried about it. The only problem is the extra traffic to the database.
Maybe the extra traffic could cost money or slow down the database?
Maybe hackers could abuse that somehow? I'm not sure.
I'd say it's just a Medium severity.

## 5: Nav goes offscreen at phone size

### Description

This is a Usability Issue.
When logged in on a phone, you can only see about half of the "Campaign" link,
with "Logout" all the way off the screen.

### Steps to reproduce

1: Log in and shrink your browser to a phone screen size. You can do this in Chrome
by opening the Chrome Dev Tools and clicking the "Toggle Device toolbar" option, then choosing
a phone model or "Responsive" and passing in numbers. I like to test at 360px, which is
the smallest modern phone screen width.
2: Notice "Campaign" and "Logout" are going off the screen to the right with a scrollbar
to scroll right.

### Expected behavior

The nav stays on the screen somehow. At ShiftKey, one of our apps used a hamburger menu
for the nav, where there's an icon with 3 bars that can open/close a popup if you click it.
The popup has all the nav links in there vertically. That's a bit fancy though. An easier way could be to just stop making the nav links float left/right and instead have them top/bottom just on the page all the time without a popup. Like the JamLoop logo link would be at the top, "Campaign" would be in the middle, and "Logout" would be at the bottom.

### Actual behavior

It doesn't stay on the screen.

### Severity

Low. Users can still scroll right to logout, this isn't preventing them from doing anything.
People might just get confused if they can't find the logout link right away,
but once they find it the first time, they'll know where it is for the next time.

# Honorable Mentions:

## 6: Can’t forget your password, link goes nowhere (feature-in-progress or url bug?)

## 7: Weird logged out screen with button that suggests you can create a campaign BEFORE logging in

## 8: Login form looks “gross” at phone size (touches screen edges)

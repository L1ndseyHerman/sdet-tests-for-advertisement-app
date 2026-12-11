# Welcome

Hi! Welcome to my Cypress tests! This is my ReadMe for Step 2 of the Jamloop SDET Challenge.
I decided to write the tests in Cypress, the integration testing framework I'm used to,
when I realized this is a Next.js app.
I've never worked on a Next.js app before, just React and TypeScript, so I wasn't sure
how easy or difficult writing tests for it might be, and decided to focus on one
new thing at a time instead of Playwright as well.

## a

To run the Cypress tests, first you'll need to run the regular app. To start off,
1: Open this project in VS Code. Other IDEs might work too, I did this in VS Code though.
2: Once you've opened VS Code, click "View" at the top, then "Terminal" on the dropdown.
My terminal defaults to Powershell, but some other types might work too.
3: After that... so I unfortunately didn't realize pnpm was a type of package manager  
when I first set the app up. I thought someone just typo'd npm, whoops! So I did an npm install and now there's 2 package managers. So to start the app, type "npm run dev" and hit enter.
4: Wait awhile for the app to start up, it's a bit slow at least on my old laptop.
To be sure it's done, you could open your favorite browser and try going to localhost:3000.
You should see a page with the JamLoop logo and a "Create Campaign" button and things.
5: Once you're sure it's done loading, go back to your terminal and click the "+" on the right
to open a second one.
6: Type "npx cypress open"
7: Wait for a Cypress window to pop-up (I'm on a Windows laptop btw). Eventually,
it should have an E2E Testing button that says it's configured and a Component Testing
button that says it's not configured. Click on the E2E Testing.
8: So at ShiftKey, I think someone figured out a setting to make sure Chrome and things
would clear cookies in-between tests just in Cypress, not in your actual Chrome.
I didn't look into how to do that for these tests, my Chrome and other things don't work,
only the depricated Electron does unfortunately, so choose Electron and then
"Start E2E Testing in Electron".
9: The next screen has the tests at the bottom, such as "campaigns-page". The code for these
is in the cypress -> e2e folders. I mocked the campaign creates and updates, so they should
all pass no matter what order you run them in, so just click a test and get started!
10: Once a test is done running, you can click the "x" on that window and it'll go back to the choosing a browser window so that you can go to the next test in Electron too.

## b

So my goal was to at least have 1 test for each thing on each page. For example,
testing that 1 set of data showed up correctly on the campaigns table. Ideally, there would be
multiple tests to make sure data shows up correctly on the table. For example, one set of data
might only have one item in the publishers array while another might have multiple, or
one might have start and end times in an EST timezone vs another some other timezone, etc.
But I decided multiple tests could wait.

The other type of workflow I didn't test thouroghly was errors for specific inputs on the forms.
I think unit tests, such as the Jest tests we used at ShiftKey are a better place for testing
a specific component like a form in more detail, while Cypress tests are better for testing
the connections between pages, for example, checking that when you click the
"Create Campaign" button, that it tries to send the correct data back to the table
via the HTTP request.

## c

Like I said in b, I would add multiple tests for certain things to test different types of data.
For example, I never logged in with the second user to test anything, but that's something
I'd like to do.

I also had some trouble testing logging out and in again, I'd like to
write a test for that.

Also if this was a real app I'd try to mock users/their data with fixtures too instead of
reaching out to the real database a bunch.

## d

It depends on what all gets added to this app. At ShiftKey, we had four roles, so things were
mostly organized by role. Like there was an "employee" folder, a "scheduler" folder, etc.
Each folder was then further organized by features.
There were also a few logged-out tests outside of the folders.
But it was a bit random, like there was also a "Who's On" folder outside of the roles
because a different team worked on that feature and just
kind of kept their tests seperate from everyone else's.
There was also a small amount of tests that used real dev environment data
instead of mocking all the data with fixtures. Those tests were in a seperate folder
from the role folders as well.

You can see my folders for how I organized it so far. I tested the 404 page when logged out
AND logged in so I didn't put it in either folder.

## e

At ShiftKey, we had a pipeline that would run all the Cypress tests every time a PR
was created, as well as anytime someone pushed another commit to the PR.
That seemed to work pretty well, so maybe something like that.

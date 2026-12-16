<h1>Business Esbjerg</h1>
<h2>Brief description of the system and its core functionality</h2>
<p>This is a holiday management system made for Business Esbjerg since they needed a new system for managing holiday. This holiday management system contains three user roles: Employee, Accountant, Admin. Employees have an overview where they can apply for holiday, see their account balances from weeks 1-5 and week 6 along with account balance rules and also see when public holidays fall.
Employees also have a page for keeping track of whether their holiday requests have been approved/declined. Approved holiday requests will be shown into the system for employees as upcoming holidays. Employees have the option to request holiday sickness on approved holiday requests. For Employees there is also a separate page for seeing every employees holiday in the system for all dates, which works as a calendar.</p>
  
<p>Accountants can see all holiday requests from employees and approve/decline holiday requests. The same they can do with holiday sickness requests. Accountants also have a page for assigning the monthly holiday accrual for weeks 1-5 and week 6 accounts for every employee in the system which will add holiday to all employees' account balances. </p>

<p>Admins have a page where they can perform CRUD operations on Employees, Accountants and Admins which is viewing, creating, updating and deleting information. When creating or editing an employee, they can also assign the employee a working schedule.
  
<p>Admins also have a page where they can change the system settings and when changing a system setting parameter, they can set which date this should come into effect along with setting new parameters to be used. In this way, old system settings are never rewritten in order to keep track of older system settings.</p>

<h2>To use the program</h2>
<p>Link to deployed system: https://businessesbjerg-client.fly.dev/</code></p>
<p>Link to backend with swagger methods: https://businessesbjerg-small-lake-4100.fly.dev/swagger/index.html</p>

<p>If you want to run the program locally via docker instead, you can do the following:</p>
<p>1. Download docker desktop and have docker desktop running</p>
<p>2. Download the project</p>
<p>3. Open a terminal in the project without going into any folders and type <code>docker compose up --build</code></p>
<p>Which will start the frontend at: http://localhost:3000/</p>
<p>And the backend at: http://localhost:5000/</p>
<p>For the backend, add /swagger/index.html at the end of the url so the url becomes http://localhost:5000/swagger/index.html in order to see the swagger methods</p>


<h2>Technologies used to build the program</h2>
<h2>Client layer</h2>
<b>Bun, React, React router, Typescript, CSS, swagger-typescript-api</b>

<h2>API layer</h2>
<b>C#, .NET 10 / ASP.NET Core, LinqToDB, SQLite, NSwag / Swagger</b>

<h2>Security</h2>
<b>JWT Tokens, Argon2, ASP.NET core Authorization</b>

<h2>Tests</h2>
<b>Unit and integration tests: xUnit</b>
<br/>
<b>E2E tests: Playwright</b>

<h2>Deployment</h2>
<b>Fly.io</b>

<h2>Other tools used</h2>
<b>Github, Git, Github actions, Github project board, Docker, Docker compose</b>



<h2>Users</h2>

<table>
<thead>
  <tr>
    <th>Username</th>
    <th>Password</th>
    <th>Email</th>
    <th>Role</th>
  </tr>
</thead>
  <tbody>
    <tr>
      <td>Charles</td>
      <td>mypassword</td>
      <td>Charles@businessesbjerg.com</td>
      <td>Employee</td>
    </tr>
    <tr>
      <td>Anders</td>
      <td>mypassword</td>
      <td>Anders@businessesbjerg.com</td>
      <td>Employee</td>
    </tr>
    <tr>
      <td>Sofia</td>
      <td>mypassword</td>
      <td>Sofia@businessesbjerg.com</td>
      <td>Employee</td>
    </tr>
    <tr>
      <td>Laurits</td>
      <td>mypassword</td>
      <td>Laurits@businessesbjerg.com</td>
      <td>Accountant</td>
    </tr>
    <tr>
      <td>Michael</td>
      <td>mypassword</td>
      <td>Michael@businessesbjerg.com</td>
      <td>Admin</td>
    </tr>
    </tr>
  </tbody>
</table>

<h2>Overall architecture of the project</h2>
<h2>API</h2> <br/>
<p>The API layer manages all the logic to what the database should do. The Client layer often works together with the API layer as in the program some information from the client layer that the user inputted is sent to the API layer where the API layer then has hardcoded rules that decides what to do with this information, and then makes a request to the database with this information. For example, when an employee requests holiday, then this information is sent to the API layer where the API layer performs server side data validation such as checking whether the employee has enough holiday days on their balance to request holiday, checks which account balance this holiday request is from and such validation logic. The API layer then rules this out and either sends an error message back if something went wrong, or if it went correct, updates the database.</p>


<h2>Client</h2>
<p>The Client layer is where all the graphical components are created in the system. The client layer also allows the users to interact with these graphical components where the client layer also stores what the user does, for example what the user writes into an input field for a holiday date to be requested. The client layer often works with the API layer as the client layer sends this information that the user inputted to the API layer where the API layer then checks the rules for whether this can be done and then the API layer adds it into a database if validation is correct.</p>

<h2>Infrastructure</h2>
<p>The infrastructure layer manages all the database configurations and connections to the database. The Infrastructure layer also includes all the business entities used in the program. For example the infrastructure layer includes a business entity HolidayWeek1to5Balance, where this entity stores information about the HolidayWeek1to5 balance such as earning periods, usage periods, an Id, a connection to a UserId, total holidays available and such things.</p>



<h2>Security</h2>
<h3>Authentication</h3>
<p>The program contains authentication. This is used so when a user logs in to the system with a username and password, then the login credentials must match an existing user found in the database with that username and password. If a user logs in with an incorrect username or password, they will get an error message saying invalid login credentials. If they log in with a valid username and password, they will successfully be logged in to the system and the system will check which role is tied to the account and log in to either the employeepage, accountantpage or adminpage depending on what the users role is.</p>

<h3>Authorization</h3>
<p>The program uses role-based authorization. This means employees can only access employee related things. Accountants can access accountant related things and admins can access admin related things. </p>

<table>
<thead>
  <tr>
    <th>User role</th>
    <th>Can access what</th>
  </tr>
</thead>
  <tbody>
    <tr>
      <td>Employee</td>
      <td>Request holiday, My holiday requests, Request sickness, Request holiday transfer, Calendar</td>
    </tr>
    <tr>
      <td>Accountant</td>
      <td>Manage holiday requests, Manage sickness requests, Manage holiday transfer requests, Assign monthly accrual</td>
    </tr>
    <tr>
      <td>Admin</td>
      <td>Manage users, manage system settings</td>
    </tr>
    </tr>
  </tbody>
</table>

  
<p>In the API layer there are different classes which manage database related things. All the methods from these classes make use of ASP.NET core Authorization technology. The methods from these classes in the API layer makes use of this keyword  <code>Authorize[Roles = "TheRolesThatUseThis"]</code> endpoint. For example, a method from the systemsettingqueries in the API layer has this endpoint written <code>Authorize[Roles = "Admin"]</code>. This does so only users with the <code>admin</code> role can access this method from the program. You can also assign this keyword at the top of a class, which does so all methods from that class will inherit this keyword instead of assigning it to a specific method.</p>

<h3>Password hashing</h3>
<p>The program makes use of argon2id password hashing. Argon2id is a very strong password hashing algorithm that transforms the users password into a long hashed string that is then stored in the database. This is useful for the application in case the database is compromised. In that case, then all the passwords will not be stored directly in the database, but they will instead be in a hashed format. This does so that the person that compromises the database will have no use of these hashes. When a user is registered in the program, the password hasher from the security folder in the API layer manages hashing their password, and the password is then subsequently stored as a hash in the database.</p>

<h3>Jwt-tokens</h3>
<p>The program makes use of Jwt-tokens (Json web tokens) which is a long string of characters and numbers that identifies a specific user. The token contains the users id, username and role. The program can make use of this token of a current user logged in because the program can get the id of the user logged in by decoding the id from the token of the current user logged in. This is useful as in some cases the program needs the id of a specific user in order to do specific stuff in the program. For example when the API layer needs to make some request to the database then the user's id is needed in order to perform this operation and to tie this operation to that user. So in this way we have the usersId from the token. Every time a user logs in, they are generated a token alongside with the role they are signed in as. This token will expire after 5 hours. It is set as 5 hours in order to stop users being idle. When a user isn't logged in, they have no token. When a user logs out of the program, their token and role is removed from the browsers sessionStorage. </p>



<h2>Summarize the current state of the project (what works, known bugs, etc)</h2>

<h2>Login page</h2>
<p>The login page works. You log in with a username and password and the program then figures out what role your account is tied to and logs you in to either the Employee, accountant or admin page depending on what role your account points to. If a user logs in with a username and password that does not match an existing account stored in the database, an error message is shown for the user.</p>

<h2>Employee pages</h2>
<h3>Request holiday page</h3>
<p>You can request holiday as an employee. When requesting holiday, you select the holiday type (normal holiday or summer holiday), you select a start date and an end date, and select whether the account balance should be from weeks 1-5 or week 6. The program includes validation logic when requesting holiday in order to ensure good practices for the user. For example, when selecting the holiday type as "Normal holiday", the program sets the minimum date able to be requested 1 month ahead (the default setting from the programs systemsettings). When requesting summer holiday, the program sets the minimum date able to be requested 3 months ahead (The default setting from the programs systemsettings). If an employee requests summer holiday but the start date and end date are not within the summer holidays usage period, the program will throw an error.</p>
  
<p>When requesting holiday, the program validates whether the end date comes after the start date and if this is not the case, then an error message is displayed for the user. The program also checks that all input fields are filled when requesting holiday.</p>

<p>The program loads the employee's account balance at the request holiday site so the employee can see the account balance rules and have an overview over their own account balance for weeks 1 to 5 and week 6. For the weeks 1 to 5 account balance, holidays are counted and measured as days. For the week 6 account balance, holidays are counted and measured as hours. When requesting holiday for the weeks 1 to 5 account balance, the program counts the number of holidays requested as days. The program then uses the total holiday days available from the employee’s weeks 1 to 5 account balance and subtracts all the total holiday days summed from the employee’s pending holiday requests and checks whether this number is greater than the requested days to decide if the employee is able to request holiday. When requesting holiday for week 6, the program uses the employee's working schedule which by default is 7.5 hours worked Monday-Thursday and 7 hours worked Friday, and calculates the amount of holiday hours requested. The program then uses the total holiday hours available from the employee’s week 6 account balance and subtracts all the total holiday hours summed from the employee’s pending holiday requests and checks whether this number is greater than the requested hours to decide if the employee is able to request holiday. It is an important feature that the program subtracts all the employee’s pending holiday days (week 1 to 5 account balance) or hours (week 6 balance) from the employee’s available holiday balance to decide if the employee is able to request holiday. Without this feature, the user could keep on requesting holiday if the holidays were not approved. This functionality ensures the employee’s holiday balance never goes below zero in order to prevent the user from misusing the system.</p>

<p>The program counts days between Mondays to Fridays as days you can request holiday. The program does not count Saturdays and Sundays as holiday days when requesting holiday. The program also counts off public holiday dates when requesting holiday.</p>

<p>If a holiday request is only requested in a weekend, an error message will be shown for the user. For example, if an employee requests holiday from Saturday to Sunday, then an error message will be shown for the employee since you cannot request 0 days of holiday.</p>

<p>If an employee requests holiday where all dates Monday-Sunday are included, then Monday to Friday days will be included but Saturday and Sunday days will not be included. Same thing with public holidays, the program will not allow the user to request only one day of holiday on a public holiday date, since a public holiday is counted off. However, when requesting holiday over a period where the public holiday date is included but other holiday days are also included, then the program will count the public holiday date off, but count the other days as holiday.</p>
  
<p>The program calculates the next 4 upcoming public holidays and shows them next to the user in a box that also includes a button with the text "See all holidays". When this button is clicked, the program will open a centralized box where all public holidays in the program are shown for the employee.</p>

<h3>My holiday requests page</h3>
<p>In the my holiday requests page, you can see all your submitted holiday requests and keep track of whether the holiday requests have been approved/declined. For these holiday requests, your name is shown as the person who requested holiday, you can see the requested period of the holiday from start date to end date, see the total days requested (where the system has counted off Saturdays, Sundays and public holiday dates), see whether the holiday was requested from the weeks 1 to 5 or week 6 account, see which date the holiday was requested on and see whether the holiday request has been approved or declined from the accountant. An approved holiday request will subtract the amount of days requested from your account balance for weeks 1-5 or hours for the week 6 account balance depending on what account balance was used for the request. A declined holiday request will not subtract any account balance and the status of the holiday request will be displayed as "Declined".</p>

<h3>Sickness requests page</h3>
<p>For your holiday requests that have been approved by an accountant but where the holiday has not started or ended, you can request holiday sickness which will be sent to the accountant. If the accountant approves the holiday sickness request, then the holiday days or hours used for that holiday request will be refunded to your account balance so the balance is restored. A declined sickness request will display the status "Declined" to the sickness request. Sickness requests are also displayed to the user with all the same information as the holiday requests.</p>

<h3>Request holiday transfer</h3>
<p>This function with holiday transfers is out of reach, meaning it cannot be used. However, it is supposed to do so you can request holiday transfer which will send to the accountant a request that 5 days should be moved to the next holiday period. The program does send this information with holiday transfers to the accountant when an employee requests holiday transfer. However, the accountant cannot approve/decline holiday transfer requests. For both the employee and accountant, it is written on the website that the holiday transfer function is out of reach. At the holiday transfer site for the employee, you can also see your account balance for weeks 1-5 and week 6.</p>

<h3>Calendar page</h3>
<p>In the calendar page for the employee, you can see a public calendar that displays all days of the month horizontally as a table header. All the employees in the system are presented through the vertical header row to the left of the table. In this calendar, you can then see for every employee when they are having holiday. An approved holiday will display the symbol "h" at the calendar days where that holiday is for that employee. No “h” symbol in a calendar cell to a specific day for an employee’s name means the employee isn't having any holiday that date. For the calendar you can select a year and month where the calendar will then display a calendar view for that specific year and month. The holiday calendar selects by default the current month and year but the user can then adjust this. The user can select 2 years ahead of the current year and 1 year back from the current year.</p>

<h2>Accountant pages</h2>
<h3>Holiday requests</h3>
<p>For the accountant page at the Holiday Requests site, you can approve/decline holiday requests. All holiday requests that have not been approved or declined will be shown up. You can see the employee name of the holiday request and general information about the holiday request such as holiday period requested, total days, holiday account and the day it was requested on. For this holiday request you can approve or decline it. When you approve the holiday request, then the status to the holiday request will be set as approved, and the employee can also see this. For this holiday request, the total days for weeks 1 to 5 or the total hours if account balance is week 6 will be subtracted from the employee's balance.</p>
  
<h3>Sickness requests</h3>
<p>The same thing you can do with holiday sickness requests where you can approve/decline holiday sickness requests. When doing this, the status to the holiday sickness request will be updated, so the employee also can see this updated status at the employee page. If a holiday sickness request is approved, then the total holiday days (if account balance is weeks 1 to 5) or total hours (if account balance is week 6) for the holiday request which that sickness request is tied to will be added back to the employee’s balance for either weeks 1 to 5 or week 6 depending on what account balance was used.</p>

<h3>Transfer requests</h3>
<p>The GUI to the transfer requests page is set up so you can see the employee that requested the transfer request, you can see 5 days have been requested to be transferred, see the holiday account used for the transfer request, see the date this transfer request was sent and you have a button for approving/declining the transfer request. However, as mentioned before, the transfer function is currently out of reach so an accountant cannot approve/decline transfer requests. This is displayed at the website.</p>

<h3>Assign monthly accrual</h3>
<p>For the accountant page, you have the monthly accrual page where the system loads the current monthly accrual for weeks 1 to 5 and week 6 from the system setting value. 
At this page, you have a button which will assign the monthly accrual to every employee in the system for both the weeks 1 to 5 account and week 6 account.
This function should only be used once per month as all employees should only receive this monthly accrual once per month. This works but if you wanted to make the system better, you could program so this would happen automatically, rather than requiring a human to assign everyone holiday for each month and also introducing a rate limit so an accountant cannot overabuse this.</p>


<h2>Admin page</h2>
<h3>Manage users</h3>
<p>As an Admin, you have a page for administering both employees, accountants and admins. All users in the system will be shown here. You can create a new employee where you give that employee a username, password and a working schedule and usage period to the working schedule. When doing this, the program expects you to input all fields for both the user's credentials, the working schedule and the working schedules usage period. The program also checks that the end time to all days in the working schedule comes after the start time. The program additionally checks that the end date to the working schedules usage period comes after the start date and that these dates are greater than or equal to the day this working schedule is created.</p>
<p>You can also edit an employee where you can assign that employee a new username, password, working schedule and a usage period for this working schedule where the same rules count as when creating an employee, except you are editing the employee's information. When creating and editing a specific user's name, the program will automatically adjust their email address to <strong>{username}@businessesbjerg.com</strong>
You can also delete employees which will remove their account, this is used when an employee leaves the company. The same things as mentioned here you can also do with accountants and admins, except from assigning a working schedule to them. However, you should not really create more accountants and admins, as in the project description, Business Esbjerg specified that they only wanted one accountant and admin for the system.</p>

<h3>System settings</h3>
<p>As an Admin, you have the system settings page. At the top of this page, 3 boxes are shown that displays the current rules for week 1 to 5 settings, holiday rules and week 6 settings. The program loads this with the current system settings parameter values. Below this there is a box including a dropdownmenu with the text "Select a system setting to change". When this dropdown menu is clicked, all the system settings parameters will show up where you can select one to edit. You can then edit that specific parameter where you can also select a date for which this should come into effect and where you can edit the parameter. That new system setting parameter with its new value and new date will then be applied from the specified date. If you want a change to a system setting parameter to take effect immediately, you can set its effective from date as the date this change is made. The program protects against user inputs so values applied from date must be greater than or equal to the date today. The program also checks for system setting parameters where you specify a new start date and end date, that the end date comes after the start date and that these dates are greater than the date it is being created. For parameters where you need to type in numbers or decimals, the system validates this and makes sure that the correct format is used and that the numbers are not negative. Otherwise, the program will display an error to the user.</p>
  
<p>Old system setting parameters are not deleted, as they are kept in the database so you can look up system setting parameters that were used previously. When changing a system setting parameter, there is a table on the system settings page which works to display system settings logs. This table displays the system setting parameter value that was changed, the new parameter value, the date this change was made and the date for which this change should come into effect.</p>


<h3>Testing strategy (TDD / TL)</h3>
<h2>Test last</h2>
<p>I used the TL (test last) for this project where I worked on coding the application first, then testing everything after being done developing the program. During programming the application, I did always make sure through the graphical user interface that the program was working as intended. Lastly, I tested many things and the most essential things from the program with both Unit tests, Integration tests and E2E tests.</p>

<h2>Unit tests</h2>
<p>Unit tests are about testing methods from the program that are isolated to other things, where things like databases and other dependencies are not involved.</p>
<p>For unit tests, I am testing a method to calculate the total amount of holidays requested for a specific period requested for the weeks 1-5 balance. This method takes into account both holidays, weekends and public holidays and decides the total amount of holidays.
I am also testing a method to calculate the total hours of holiday requested for a specific period requested for the week 6 balance. This method takes into account both holidays, weekends, public holidays and the employee's working schedule and decides the total amount of holidays.
For these 2 methods, I am running multiple tests, 8 unit tests in total, on both the methods in order to ensure the methods work properly. All the unit tests have been tested and they all pass.</p>
<p>To run the unit tests, you must install xUnit.</p>

<h2>Integration tests</h2>
<p>Integration tests are about testing multiple components together. For integration tests the database is used in testing, alongside with using the controllers methods from the API layer to request information to the database.</p>
<p>For integration tests I am testing many of the controllers methods from the API layer, I am testing 11 methods from the API layer here in order to ensure that everything in the program works as intended. I am testing a lot of the most essential methods for the integration tests, although you could test more methods but they are not as significant. All the integration tests have been tested and they all pass.</p>
<p>To run the integration tests, you must install xUnit.</p>

<h2>E2E tests</h2>
<p>The program contains E2E tests which are end to end tests. These tests simulates that a user logs in to the application and does some specific things. This simulation of the user doing some things is written in a programming language. The E2E tests includes 8 E2E tests, which are the following tests:</p>
<p>Testing that that the login page can be opened</p>
<p>Testing that you can login to the application as an employee</p>
<p>Testing that an incorrect login does not log you into the application</p>
<p>Testing as an employee that you can see your holiday requests</p>
<p>Testing as an employee that you can create a holiday request and it is shown under your holiday requests</p>
<p>Testing that the program gives you an error when you set the end date before the start date to a holiday request</p>
<p>Testing that as an accountant you can approve a holiday request</p>
<p>Testing as an accountant that you can decline a holiday request</p>
<p>All the E2E tests have been tested and they all pass</p>
<p>In order to run the E2E tests you must navigate to the E2E folder, install playwright, have both the backend and frontend running and write <code>npx playwright test</code> in the terminal from the E2E tests folder</p>

<p>All the tests can be found in the folders for Unit tests, Integration tests or E2E tests</p>


<h3>You must show a progression of your GitHub Project board (Halfway and at the end)</h3>
<p>Halfways:</p> 
<br/>
<img width="869" height="902" alt="image" src="https://github.com/user-attachments/assets/f9a20382-b139-456f-a05e-72f2044d1f0c" />
<br/>
<p>At the end</p>
<img width="1118" height="1056" alt="image" src="https://github.com/user-attachments/assets/39426c18-7a7b-4cb6-8efb-9e261453f357" />


<h3>You must show that you worked with sustainability. (A screenshot of before and after Lighthouse)</h3>
<p>1. Chrome DevTools (Network Tab): Measure total payload transferred (MB), number of HTTP requests, and response times. </p>
<p>Total payload transferred: 2.0 MB transferred. </p>
<p>Number of HTTP requests on the login page: 5. However, when you log in to the program the program will make some API requests to the database in order to fetch information. </p>
<p>Response times finish: 263 ms</p>


Sustainability lighthouse report: <br/>
<img width="361" height="353" alt="image" src="https://github.com/user-attachments/assets/bacd1e74-cba8-4d33-9435-aa3f53843840" />



<h3>You must disclose further work. Things you did not do, but would have done with more time.</h3>
<p>A lot of the features and requirements have been implemented and have been tested very thoroughly that it is working. However, you can always add more features with more time in order to enhance the programs functionality further. Examples from the project requirement include: </p>
<p>Having the ability to have a negative holiday debt of 5 days and adding so the holiday debt must not be negative after the 31st of August</p>

<p>Right now, the holiday transfer GUI is implemented and it is also set up so an employee requests holiday transfer and this is sent to the accountant. The account sees transfer requests from employees, however, the approve/decline buttons to holiday transfers do not do anything. However, from the project description it was also specified that Business Esbjerg was not allowing this at the moment but our system should implement it in order to future-proof it.</p>

<h3>Examples I could come up with myself in order to improve the program further</h3>
<p>The ability that the system settings automatically adjust themselves after a year has passed so an admin does not need to configure them again, although this does not take much time to configure as you just set them with new dates.</p>
<p>Being rate limited when trying to log in to the program too many times</p>
<p>Having the ability to take the action back as an Accountant when clicking on assign the monthly holiday accrual to every employee</p>

<h3>AI Disclosure</h3>
<p>Throughout this project, AI has been used. AI has been used as a tool to help me explain concepts, explain code and help me with a few complex methods that I could not get working. AI has not been used to generate any files. I have been coding the application myself and navigating the different structures myself, but only using AI as an assisting tool as mentioned. AI was used in the early phase of the project for brainstorming, in order to give me ideas on how I could design the GUI to the application. AI has not been used for generating text. This report is written by myself and all the project texts in the program are also written by me. AI was not used for feedback.</p>

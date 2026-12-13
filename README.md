<h1>Business Esbjerg</h1>
<h2>Brief description of the system and its core functionality</h2>
<p>This is a holiday management system. It contains the roles <code>Employee</code>, <code>Accountant</code>, <code>Admin</code>. Employees can apply for holiday, see their holiday requests and see whether the requests have been approved/declined. Approved holiday requests will be shown into the system for employees as upcoming holidays. Employees can also see their colleagues holiday and see when public holidays fall. The rules for holiday and holiday periods are presented for employees. Employees can also see how much holiday they have available to use and when these holidays must be used. Furthermore, employees also have a function to see how much holiday they would have on a future date. Accountants can see all holiday requests from employees and approve/decline holiday requests. Admins can change the system settings and when changing a system setting parameter, they can set which date this should come into effect. In this way, old system settings will still be stored with their values used back then, only after the requeted date the system settings will change to using these new values so the old periods are not overwritten. Admins can also perform CRUD operations on Employees witch is viewing, creating, updating and deleting employees. When creating an employee, they can also assign the employee a working schedule.<p>

<h2>To use the program</h2>
<p>You can use the program in two ways, either you can open the website from this deployed link: <code>LinkToBeInserted</code></p>


<h2>Technologies used to build the program</h2>
<h2>Client layer</h2>
<b>Bun</b>
<b>React</b>
<b>React router</b>
<b>Typescript</b>
<b>CSS</b>
<b>swagger-typescript-api</b>

<API layer 
C#
.NET 10 / ASP.NET Core
LinqToDB
SQLite
NSwag / Swagger
React router 

Security
JWT Tokens 
Argon2
ASP.NET core Authorization

Unit and integration tests 
xUnit

Deployment
Fly.io

Other tools used
Github
Git
Github actions 
Github project board 
Docker / Docker compose 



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
      <td>charles@businessesbjerg.com</td>
      <td>Employee</td>
    </tr>
    <tr>
      <td>Anders</td>
      <td>mypassword</td>
      <td>anders@businessesbjerg.com</td>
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
      <td>laurits@businessesbjerg.com</td>
      <td>Accountant</td>
    </tr>
    <tr>
      <td>Michael</td>
      <td>mypassword</td>
      <td>michael@businessesbjerg.com</td>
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
<p>The infrastructure layer manages all the database configurations and connections to the database. The Infrastructure layer also includes all the business entities used in the program. For example the infrastructure layer includes a business entity HolidayWeek1to5Balance, where this entity stores information about the HolidayWeek1to5 balance such as earning periods, usuage periods, an Id, a connection to a UserId, total holidays available and such things.</p>



<h2>Security</h2>
<h3>Authentication</h3>
<p>The program contains authentication. This is used so when a user logs in to the system with a username and password, then the login credentials must match an existing user found in the database with that username and password. If a user logs in with an incorrect username or password, they will get an error message saying invalid login credentials. If they login with a valid username and password, they will successfully be logged in to the system and the system will check which role is tied to the account and log in to either the employeepage, accountantpage or adminpage depending on what the users role is.</p>

<h3>Authorization</h3>
<p>The program uses role-based authorization. This means employees can only access employee related things. Accountants can access accountant related things and admins can access admin related things. In the API layer there are different classes which manage database related things. All the methods from these classes make use of ASP.NET core Authorization technology. The methods from these classes in the API layer makes use of this keyword  <code>Authorize[Roles = "TheRolesThatUseThis"]</code> endpoint. For example, a method from the systemsettingqueries in the API layer has this endpoint written <code>Authorize[Roles = "Admin"]</code>. This does so only users with the <code>admin</code> role can access this method from the program</p>. You can also assign this keyword at the top of a class, which does so all methods from that class will inherit this keyword instead of assigning it to a specific method.

<h3>Password hashing</h3>
<p>The program makes use of argon2id password hashing. Argon2id is a very strong password hashing algorithm that transforms the users password into a long hashed string that is then stored in the database. This is useful for the application in case the database is compromised. In that case, then all the passwords will not be stored directly in the database, but they will instead be in a hashed format. This does so that the person that compromises the database will have no use of these hashes. When a user is registered in the program, the password hasher from the security folder in the API layer manages hashing their password, and the password is then subsequently stored as a hash in the database.</p>

<h3>Jwt-tokens</h3>
<p>The program makes use of Jwt-tokens (Json web tokens) which is like a long string of characters or numbers that identifies a specific user. The token contains the users id, username and role. The program can make use of this token of a current user logged in because the program can get the id of the user logged in by decoding the id from the token of the current user logged in. This is useful as in some cases the program needs the id of a specific user in order to do specific stuff in the program. For example when the API layer needs to make some request to the database then the users id is needed in order to perform this operation in order to tie this operation to that user. So in this way we have the usersId from the token. Every time a user logs in, they are generated a token alongside with the role they are signed in as. This token will expire after 5 hours. It is set as 5 hours in order to stop users being idle. When a user isn't logged in, they have no token. When a user logs out of the program, their token and role is removed from the browsers sessionStorage. </p>



<h2>Summarize the current state of the project (what works, known bugs, etc)</h2>

<h2>Login page</h2>
The login page works. You log in with a username and password and the program then figures out what role your account is tied to and logs you in to either the Employee, accountant or admin page depending on what role your account points to. If a user logs in with a username and password that does not match and exisiting account stored in the database, an error message is shown for the user.

<h2>Employee pages</h2>
<h3>Request holiday page</h3>
<p>You can request holiday. When requesting holiday, you select the holiday type (normal holiday or summer holiday), you select a start date and end date, and select whether the account balance should be from weeks 1-5 or week 6. The program includes validation logic, for example when selecting the holiday type as "Normal holiday", it will set the minimum date able to be requested 1 month ahead and when requesting summer holiday it sets the minimum date able to be requested 3 months ahead. When requesting holiday, it determines whether the end date comes after the start date and if this is not the case, then an error message is displayed for the user and the input fields are reset. The program also checks if you have enough days of holiday available in order to request holiday, if this is not the case then an error message is shown for the user and the input fields are reset. The program counts off Saturdays and Sundays as holiday days. The program also counts off public holiday dates. If a holiday request is only requested in a weekend, an error message will be shown for the user. For example if you request holiday from saturday to sunday, then an error message will be shown for the user since you are requesting 0 days of holiday. However, if you request holiday where both weekdays and weekends are included, then the weekdays will be counted and the weekends not included, as stated earlier. Same thing with public holidays, you cannot request holiday only on one public holiday, since a public holiday is counted off, however you can request holiday over a period where the public holiday date is included, and it will just count the public holiday date off, but count the other days as holiday. The program is protected against a bug where a user can create multiple holiday requests until they have been approved. The program is protected against this in the way that for the user requesting holiday, then the program stores the available days the user currently has and the program then also calculates the total days from all the pending requests to that user. It then subtracts the sum of the days on the pending requests with what the user has available of holiday. In this way, the program prevents the user from abusing the system and making endless holiday requests so the user can never have more holiday at the time than what they have on their holiday balance as available days.
  
In the request holiday page, you can see your two holiday account balances for weeks 1-5 and week 6 with their usuage periods, earning periods, how much holiday you earn per month and how much holidays you have left. The system also shows the next 4 upcoming public holidays, and you can click on a button to extend this and show all public holidays that exist</p>

<h3>My holiday requests page</h3>
In the my holiday requests page, you can see all your submitted holiday requests and keep track of whether they have been approved/declined. For these holiday requests, your name is shown as the person who requested holiday, you can see the requested period of the holiday from start date to end date, see the total days requested (where the system has counted off Saturdays, Sundays and public holiday dates), see which date the holiday was requested and see whether the holiday request has been approved or declined from the accountant. An approved holiday request will subtract the amount of days requested from your account balance with weeks 1-5 or week 6 depending on what account balance was used for the request. A declined holiday request will not subtract any account balance and the status of the holiday request will be displayed as "Declined". 

<h3>Sickness requests page</h3>
<p>For your holiday requests that have been approved by an accountant but have not reached its end date yet, you can request sickness which will be sent to the accountant. If the accountant approves the sickness request, then the holiday days or hours used for that holiday request will be renewed so the balance is restored. A declined sickness request will display the status "Declined" to the sickness request. Sickness requests are also displayed to the user with all the same information as the holiday requests.  </p>

<h3>Request holiday transfer</h3>
<p>You can request holiday transfer which will send to the accountant a request that 5 days should be moved to the next holiday period. At the holiday transfer site for the employee, you can also see your account balance for weeks 1-5 and week 6. The accountant can then approve/decline this request.</p>

<h3>Calender page</h3>
<p>In the calender page for the employee, you can see a public calender that will display all days of the month horizontally as a table header. All the employees in the system are presented through the vertical header row where you can then see for all employees where they have holiday. An approved holiday will display the symbol "h" in the calender days where that holiday is. No symbols in one of the calender cells to a specific day means the employee isn't having any holiday that date. For the calender you can select a year and month which the calender should display the calender for that year and month. The holiday calender selects by default the current month and year. The user can then select 2 years ahead of the current year and 1 year back from the current year. All months can be selected</p>

<h2>Accountant page</h2>
<p>For the accountant page at the Holiday Requests site, you can approve/decline holiday requests. All holiday requests that have not been approved or declined will be shown up. You can see the employee name of the holiday request and general information about the holiday request such as start date to end date, total days and the day it was requested. For this holiday request you can approve or decline it. When you approve the holiday request, it will show this for the user with the status "approved for that holiday request" and the total holiday days to that holiday request will be subtracted for the employee. The same thing you can do with holiday sickness requests and holiday transfer requests, where you can approve/decline and the action will be sent back the the employee. For the accountant page you also have the monthly accrual page where you can click on a button, which will add the amount of holidays defined per month in the system settings to every employee in the system. This should be done once per month as all employees earn holiday per month. This works but if you wanted to make the system better, you could program so this would happen automatically, rather than requiring a human to assign everyone holiday for each month. </p>

<h2>Admin page</h2>
<p>For the admin page you have page for administrating both employees, accountants and admins. All users in the system will be shown here. You can create a new employee where you give that employee a username and password and a working schedule. You can also edit an employee where you can assign that employee a new username, password and working schedule. When creating and editing a specific users name, the program will automatically adjust their email address to <strong>{username}@businessesbjerg.com</strong>
You can also delete employees which will remove their account, this is used when an employee leaves the company. The same things as mentioned here you can also do with accountants and admins, except from assigning a working schedule to them. However, you should not really create more accountants and admins, as in the project description, Business Esbjerg specified that they only wanted one accountant and admin for the system. </p>

<p>For the admin page you also have the system settings page. At the top of this page, 3 boxes are shown that displays the current rules for week 1 to 5 settings, holiday rules and week 6 settings. Below this there is a box including a dropdownmenu with the text "Select a system setting to change". When this dropdown menu is clicked, all the system setting parameters will show up where you can select one to edit. You can then edit that specific parameter where you can also select a date for which this should come into effect. That new system setting parameter with its new date will then be applied from the specified date. Old system setting parameters are not deleted, as they are kept in the database so you can look up system setting parameters that were used previously. When changing the system settings, there is a box below which will display the system setting value that was changed, when this happened and et cetera.</p>




<h3>Supply link for deployed system (API (preferably link directly to swagger) and and client app)</h3>

<h3>Testing strategy (TDD / TL)</h3>
<h2>Test last</h2>
<p></p>I used the TL (test last) for this project where you work on coding the application first, then testing everything after you are done developing the program. During programming the application, I am always checking through the graphical user interface that it works as intended. 
The applications contains both Unit tests, Integration tests and E2E tests. </p>

<h2>Unit tests</h2>
<p>For unit tests, I am testing a method to calculate the total amount of holidays requested for a specific period requested. This method takes into account both holidays, weekends and public holidays and decides the total amount of holidays. </p>

<h2>Integration tests</h2>
<p>For integrations tests I am testing many of the controllers methods from the API layer and also testing the database along with this. I am testing a lot of the most essential methods in the integration tests, although you could test more methods but they are not as significant.</p>

The application also contains E2E tests which are like a simulation of a user using the program where in the e2e test you write some code which sort of imagines that a user is clicking through the GUI and doing some stuff.


<h3>You must show a progression of your GitHub Project board (Halfway and at the end)</h3>
Halfways: 
<img width="869" height="902" alt="image" src="https://github.com/user-attachments/assets/f9a20382-b139-456f-a05e-72f2044d1f0c" />


<h3>You must show that you worked with sustainability. (A screenshot of before and after Lighthouse)</h3>


<h3>You must disclose further work. Things you did not do, but would have done with more time.</h3>


<h3>AI Disclosure</h3>
Throughout this project, AI has been used. AI has been used as a tool to help me explain concepts, explain code, help me with a few complex methods that I could not get working and troubleshoot code errors. However, I have been coding the application myself and navigating the different structures myself, but only AI as an assiting tool as mentioned.

<h3> You must disclose what Files were generated by AI. </h3>


<h3> You must disclose how you used AI for Feedback. </h3>

<h3> You must disclose if AI was used for brainstorming. </h3>

You must disclose if AI was used for generating text.

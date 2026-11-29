<h1>Business Esbjerg</h1>
<h2>Brief description of the system and its core functionality</h2>
<p>This is a holiday management system. It contains the roles <code>Employee</code>, <code>Accountant</code>, <code>Admin</code>. Employees can apply for holiday, see their holiday requests and see whether the requests have been approved/declined. Approved holiday requests will be shown into the system for employees as upcoming holidays. Employees can also see their colleagues holiday and see when public holidays fall. The rules for holiday and holiday periods are presented for employees. Employees can also see how much holiday they have available to use and when these holidays must be used. Furthermore, employees also have a function to see how much holiday they would have on a future date. Accountants can see all holiday requests from employees and approve/decline holiday requests. Admins can change the system settings and when changing a system setting parameter, they can set which date this should come into effect. In this way, old system settings will still be stored with their values used back then, only after the requeted date the system settings will change to using these new values so the old periods are not overwritten. Admins can also perform CRUD operations on Employees witch is viewing, creating, updating and deleting employees. When creating an employee, they can also assign the employee a working schedule.<p>

<h2>To use the program</h2>
<p>You can use the program in two ways, either you can open the website from this deployed link: <code>LinkToBeInserted</code></p>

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
      <td>Lars</td>
      <td>mypassword</td>
      <td>lars@businessesbjerg.com</td>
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
      <td>michael</td>
      <td>mypassword</td>
      <td>michael@businessesbjerg.com</td>
      <td>Admin</td>
    </tr>
    </tr>
  </tbody>
</table>

<h2>Overall architecture of the project</h2>
<h2>API</h2> <br/>
<p>The API layer manages all the logic to what the database should do. For example, when an employee requests holiday, then this information is sent to the API layer where the API layer performs server side data validation such as checking whether the employee has enough holiday days on their balance to request holiday and such validation logic. If the employee doesn't have enough holiday days on their balance, the API will return this. On the other hand, if the employee has enough holidays on their balance then it will request this to the database</p>

<h2>Client</h2>
<p>The Client layer is where all the graphical components are created in the system. The client layer also allows the users to interact with these graphical components where the client also stores what the user does, for example what the user writes into an input field for a holiday date to be requested. The client often works with the API layer as the client sends this information that the user inputted to the API layer where the API then checks the rules for whether this can be done and then the API adds it into a database if validation is correct.</p>

<h2>Infrastructure</h2>
<p>The infrastructure layer manages all the database configurations and connections to the database. The API layer also includes all the business entities used in the program. For example the infrastructure layer includes a business entity HolidayWeek1to5Balance, where this entity stores information about the HolidayWeek1to5 balance such as earning periods, usuage periods and such things.</p>



<h2>Security policies for who can access what</h2>
The system contains 3 roles which are Employee, accountant and admin. When an Employee logs in, they can only access employee related things. When an Admin logs in they can only access admin related things. And when an accountant logs in they can only access things related to the accountant role. 
When logging in, if the credentials are incorrect and do not match an account from the system, they will not be logged in to anything. If the login is from an account from Employee, Accountant or Admin they will be signed the role they log in as and they will also get a token. This will be stored in the browsers sessionStorage.
The system is protected so if you are in the /loginpage and you try to change the url to /adminpage, then it will not work since you need the admin role to access /adminpage. 
The program also contains security policies in the controller endpoints. For example, the admin controller contains this line of code: 
[Authorize(Roles = "Admin")]
This does so only an Admin can use these HTTP-requests in the admin controller. Same thing is done in the employee controller and accountant controller queries but just different roles used in there for the protected controller endpoints
Summarize the current state of the project (what works, known bugs, etc)



Supply link for deployed system (API (preferably link directly to swagger) and and client app)

You must disclose your testing strategy (TDD / TL)
I used the TL (test last) for this project. The reason for that is I find it easier to just kind of program, and then test the system afterward. During programming I do check that the application works as intended, so I'm like always doing E2E tests since E2E tests means testing the application that it works as intended.


You must show a progression of your GitHub Project board (Halfway and at the end)


You must show that you worked with sustainability. (A screenshot of before and after Lighthouse)


You must disclose further work. Things you did not do, but would have done with more time.


AI Disclosure - We all use it, the goal is not to write a thousand lines, but to document and be open about the use of the tool.


You must disclose what Files were generated by AI.

You must disclose how you used AI for Feedback.

You must disclose if AI was used for brainstorming.

You must disclose if AI was used for generating text.

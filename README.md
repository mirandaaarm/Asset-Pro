PROJECT TITLE & DESCRIPTION:
Asset Pro is a full-stack web application designed to help users organize, manage, and track assets and metrics. The application provides fully customizable templates, historical record tracking, and administrative tools for managing user accounts and permissions.


FEATURES:
Users are able to create and manage asset templates, enter and update asset information, and organize and track asset records. They are also able to create and manage metric templates for a specific asset, enter and update metric information, and track historical metric data. In the history section they are able to view records on all asset and metrics and export records to a CSV file. Under user administration, user's with access are able to create new user accounts, edit profile information, manage permissions and delete accounts.


TECHNOLOGIES USED:
Technologies used for the frontend are HTML, CSS, and JavaScript. Backend used Node.js and Hapi.js. Database used MongoDB. Version control is done with Git and GitHub.


MY CONTRIBUTIONS:
This project was developed as a collaborate software engineering capstone project by a team of 5 people. It demonstrates full-stack web development, database integration, CRUD operations, and user administration. On this team, I served as the scrum master,took more of the front-end responsibilities, and contributed to both technical development and project coordination. On the original deployment of this project I designed and implemented user interfaces for creating, editing, and filling both asset templates and metric templates. I also helped integrate front-end functionality with backend API endpoints. Following the completion of the original capstone project, I continue to develop this project independently to improve functionality and usability. I redesigned application interfaces, expanded administrative functionality, implemented more backend API endpoints, enhanced error handling, and prepared the application for presentation through GitHub.


PREREQUISITES & INSTALLATION:
Prerequisites include Node.js and npm, as well as MongoDB running locally.

To install Asset Pro:
1. Clone the repository.
2. Open the project folder in a terminal.
3. Install dependencies: npm install
4. Start local MongoDB instance.
5. Start the application using the command configure in package.json.

This application requires a local MongoDB database and appropriate sample data. Database contents are not included in this repository.


USAGE & EXAMPLES:
![Asset Pro Dashboard](capstone/screenshots/dashboard.png)

1. Creating an Asset Template:
An organization wants to keep track of its company vehicles. A user can create a customizable asset template containing fields such as VIN number, make and model, license plate number, and mileage. Users can also choose which field becomes the identifier for asset information.Once the templace is created, users can reuse it to record information for multiple company vehicles without recreating the form each time.

![Asset Menu](capstone/screenshots/assetMenu.png)
![Registered Asset Template](capstone/screenshots/registeredAssetTemplate.png)
![Saved Asset Template](capstone/screenshots/savedAssetTemplate.png)

2. Recording Asset Information:
After creating the asset template, a user can enter information about a specific company vehicle. This information will be submitted in MongoDB and can be accessed through the application's historical records.

![Filled Asset Template](capstone/screenshots/filledAssetTemplate.png)
![Saved Filled Asset Template](capstone/screenshots/savedFilledAssetTemplate.png)

3. Tracking Operation Metrics:
The organization now wants to monitor its monthly maintenance expenses. A user can create a metric template containing fields such as reporting date, department, maintenance cost, number of repairs, and additional notes. Users can submit metric records over time to maintain a centralized history of operational information.

![Metric Menu](capstone/screenshots/metricMenu.png)
![Registered Metric Template](capstone/screenshots/registeredMetricTemplate.png)
![Saved Metric Template](capstone/screenshots/savedMetricTemplate.png)

![Filled Metric Template](capstone/screenshots/filledMetricTemplate.png)
![Saved Filled Metric Template](capstone/screenshots/savedFilledMetricTemplate.png)

4. Viewing and Exporting Historical Records:
Users can access previously submitted asset and metric records through the History section of the application. For example, a fleet manager can review historical vehicle maintenance records and export the information as a CSV file for external reporting or analysis. 

![History Menu](capstone/screenshots/historyMenu.png)
![Asset History](capstone/screenshots/assetHistory.png)
![Metric History](capstone/screenshots/metricHistory.png)

5. Managing User Accounts and Permissions:
Administrators can manage employee accounts through the administrative interface. For example, when a new employee joins the organization, an administrator can:
- Create a new user account.
- Assign the appropriate permissions based on the employee's responsibilities.
- Update account information as needed.
- Modify permissions when responsibilities change.
- Delete the account when access is no longer provided.

![Admin Menu](capstone/screenshots/adminMenu.png)
![Create User](capstone/screenshots/createUser.png)
![Manage Permissions](capstone/screenshots/managePermissions.png)


SECURITY AND DEPLOYMENT STATUS:
Asset Pro is a capstone project intended for local development and demonstration. This current implementation requires addition security work before public deployment, including secure password storage, authenticated sessions, and server-side authorization for administrative operations.


FUTURE IMPROVEMENTS:
- Implementing secure authentication and password hashing.
- Enforce user permissions on the server.
- Improve form validation and error handling.
- Deploy a secured version of the application.


ACKNOWLEDGEMENTS:
I would like to credit my original capstone team Brandon R., Daniel J., Mark J., and Daniel C. in helping contribute to this project as a whole. We have previously discussed the improvements we would like to add to this project and have allowed me to continue to work on it following our time in school. 
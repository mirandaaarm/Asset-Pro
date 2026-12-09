// postRecords is responsible for talking to the server

// sending asset template to server
function postTemplate(query)
{
    const url = 'http://localhost:3000/api/addTemplate'
    const data = query;
    const customHeaders = {
        "Content-Type": "application/json",
    }
    
    fetch(url, {
        method: "POST",
        headers: customHeaders,
        body: JSON.stringify(data),
    })
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
        });
  }

// Post Function for Post User
function postRecords(query)
{
    const url = 'http://localhost:3000/api/addRecord'
    const data = query;

    const customHeaders = {
        "Content-Type": "application/json",
    }
    
    fetch(url, {
        method: "POST",
        headers: customHeaders,
        body: JSON.stringify(data),
    })
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
        });
  }

  // Get method example to get ALL Records from a specific table
  async function getRecords()
  {
    const url = 'http://localhost:3000/api/getRecords'
    const customHeaders = {
        "Content-Type": "application/json",
    }

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: customHeaders
        });
        const data = await response.json();
        return data; // Return the fetched data
    } catch (error) {
        console.error('Error:', error);
        throw error; // Allow the caller to handle errors
    }

}

  // Post Function for Post User
function postUser(query)
{
    const url = 'http://localhost:3000/api/addUser'
    const data = query;

    const customHeaders = {
        "Content-Type": "application/json",
    }
    
    fetch(url, {
        method: "POST",
        headers: customHeaders,
        body: JSON.stringify(data),
    })
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
        });
  }

  async function deleteUsers() {
    const url = 'http://localhost:3000/api/deleteAllUsers';
    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: customHeaders
        });
        const data = await response.json();
        return data; // Return the fetched data
    } catch (error) {
        console.error('Error:', error);
        throw error; // Allow the caller to handle errors
    }
}

  // Get method example to get ALL Records from a specific table
  async function getUsers() {
    const url = 'http://localhost:3000/api/getUsers';
    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: customHeaders
        });
        const data = await response.json();
        return data; // Return the fetched data
    } catch (error) {
        console.error('Error:', error);
        throw error; // Allow the caller to handle errors
    }
}

// Get method example to get ALL Records from a specific table
async function getTemplates() {
    const url = 'http://localhost:3000/api/getTemplates';
    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: customHeaders
        });
        const data = await response.json();
        return data; // Return the fetched data
    } catch (error) {
        console.error('Error:', error);
        throw error; // Allow the caller to handle errors
    }
}

// functionality to delete template
async function deleteTemplate(id) {
    const response = await fetch("http://localhost:3000/api/deleteTemplate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
  
    const result = await response.json();
    return result;
  }
  


async function loginUser(username, password) {  // reusable function
    // browser sending request to API
    const url = 'http://localhost:3000/api/loginUser'; 

    // building a javascript object to hold username and password
    const data = {
        "username": username,
        "password": password
    };

    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        // API request
        const response = await fetch(url, {
            method: "POST",
            headers: customHeaders,
            body: JSON.stringify(data), // converting it to JSON before sending it to server
        });

        const responseData = await response.json(); // Wait for the response data from server

        return responseData;
    } catch (error) {
        console.error("Error logging in:", error);
        return -1; // Return -1 in case of an error
    }
}

async function getUserByID(id) {
    const url = 'http://localhost:3000/api/getUserByID';
    const data = {
        "id": id
    };

    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: customHeaders,
            body: JSON.stringify(data),
        });
        const responseData = await response.json(); // Wait for the response data
        return responseData;
    } catch (error) {
        console.error("Error logging in:", error);
        return -1; // Return -1 in case of an error
    }
}

async function updateUserPermissions(id, permissions) {
    const url = 'http://localhost:3000/api/updateUserPermissions';
    const data = {
        "userId": id,
        "permissions": permissions
    };

    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: customHeaders,
            body: JSON.stringify(data),
        });
        const responseData = await response.json(); // Wait for the response data
        return responseData;
    } catch (error) {
        console.error("Error logging in:", error);
        return -1; // Return -1 in case of an error
    }
}


async function updateTemplate(id, newTemplate) {
    console.log("In update template");
    const url = 'http://localhost:3000/api/updateTemplate';
    const data = {
        "oldId": id,
        "newTemplate": newTemplate
    };

    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: customHeaders,
            body: JSON.stringify(data),
        });
        const responseData = await response.json(); // Wait for the response data
        return responseData;
    } catch (error) {
        console.error("Error logging in:", error);
        return -1; // Return -1 in case of an error
    }
}

async function getRecordsbyTitle(title)
{
    const url = 'http://localhost:3000/api/getRecordsByTitle';
    const data = {
        "title": title
    };

    const customHeaders = {
        "Content-Type": "application/json",
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: customHeaders,
            body: JSON.stringify(data),
        });
        const responseData = await response.json(); // Wait for the response data
        return responseData;
    } catch (error) {
        console.error("Error logging in:", error);
        return -1; // Return -1 in case of an error
    }
}

async function a(){
    console.log(await getMetrics());
};


// updating user's full profile information and permissions
async function updateUser(id, updatedUser) {
    const response = await fetch("http://localhost:3000/api/updateUser", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: id,
            updatedUser: updatedUser
        })
    });

    const result = await response.json();

    if(!response.ok || !result.success) {
        throw new Error(result.error || "Unable to update user");
    }

    return result;
}

// deleting one user with their mongodb id
async function deleteUser(id) {
    const response = await fetch("http://localhost:3000/api/deleteUser", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({userId: id})
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to delete user");
    }

    return result;
}
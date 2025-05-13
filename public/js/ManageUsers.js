const descriptions=new Map();
function AddDescription(name,text,key){
descriptions.set(name,{text,key});
}

function ShowDescription(name){
    document.getElementById("ModalDetails").innerHTML="Organization Details ";
    document.getElementById("userName").innerText = `${descriptions.get(name).text}`;
    document.getElementById("userModal").classList.add("active");
}

async function deleteOrg(name,button){
    const key =descriptions.get(name).key;
    const response = await fetch('/admin/delete/Org', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ OrgId: key })  // ✅ send proper JSON
      });
      const data=await response.json();
      alert(`${data.message}`);
      button.closest("tr").remove();

}

function openAddOrgModal() {
    document.getElementById('addOrgModal').classList.add('active');
    // Reset form and preview
    document.getElementById('AddOrgForm').reset();
    document.getElementById('orgImagePreview').style.display = 'none';
}

function closeAddOrgModal() {
    document.getElementById('addOrgModal').classList.remove('active');
}

function previewOrgImage(event) {
    const file = event.target.files[0];
    const preview = document.getElementById('orgImagePreview');

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = "block";
        };
        reader.readAsDataURL(file);
    }
}

async function addOrganization(e) {
    e.preventDefault();
    const form = document.getElementById("AddOrgForm");
    const formData = new FormData(form);

    try {
        const response = await fetch('/admin/create/Org', {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            closeAddOrgModal();
            await LoadOrganizations();
            alert('✅ Organization added successfully!');
        } else {
            const data = await response.json();
            alert(data.message || 'Failed to add organization');
        }
    } catch (error) {
        console.error('Error adding organization:', error);
        alert('Failed to add organization. Please try again.');
    }
}

let CurrentOrg=null;
 function openAssignModal(organizationId) {
    CurrentOrg=organizationId;
    document.getElementById('assignModal').classList.add('active');
    document.getElementById('modEmail').value = '';

}

async function AssignModerator(){
    if(!CurrentOrg){
        alert("No Organization Is Selected ");
        return;
    }
    const moderatorEmail=document.getElementById('modEmail').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(moderatorEmail)){
        alert("Please Enter Valid Email ");
        return;
    }
    const response = await fetch('/admin/update/OrgMod', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ organizationId:CurrentOrg
            ,moderatorEmail:moderatorEmail })  // ✅ send proper JSON
      });

      const data =response.json();
      alert(`${data.message}`);
      LoadOrganizations();


}
async function LoadOrganizations(){
    let OrgList=document.getElementById("orgList");
    const response = await fetch('/admin/GetOrganizations', {
        method: 'GET',
      });
      const Data=await response.json();
    
      OrgList.innerHTML="";
      Data.forEach(org => {
        AddDescription(`${org.name}`,`${org.description}`,`${org._id}`)
        OrgList.innerHTML+=`
        <tr>
        <td> ${org.name} </td>
        <td> ${org.industry} </td>
        <td> ${org.members.length} </td>
        <td> ${org.moderator ? org.moderator.name : "Not Assigned"} </td>
        <td class="action-buttons">
           
            <button class="delete-btn" onclick="deleteOrg('${org.name}',this)">🗑️ Delete</button>
           
            <button class="details-btn" onclick="ShowDescription('${org.name}')">ℹ️ Details</button>
            <button class="assign-btn" onclick="openAssignModal('${org._id}')">👤 Assign</button>
            ${org.moderator ? `<button class="remove-mod-btn" onclick="removeModerator('${org._id}')">❌ Remove Moderator</button>` : ''}
        </td> 
    </tr>
        `
        
      });
   
}

async function removeModerator(organizationId) {
    if (!confirm('Are you sure you want to remove this moderator?')) {
        return;
    }

    try {
        const response = await fetch('/admin/delete/OrgMod', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ OrgId: organizationId })
        });

        const data = await response.json();
        alert(data.message);
        
        // Reload the organizations list to reflect changes
        await LoadOrganizations();
    } catch (error) {
        console.error('Error removing moderator:', error);
        alert('Failed to remove moderator. Please try again.');
    }
}

// Add event listener for page load
document.addEventListener('DOMContentLoaded', function() {
    // Load organizations if we're on the organizations section
    if (document.getElementById('organizations').classList.contains('active')) {
        LoadOrganizations();
    }
});

async function editUser(userId) {
    // Get user details from the server
    try {
        const response = await fetch(`/admin/user/${userId}`);
        const user = await response.json();
        
        // Show edit modal with user details
        document.getElementById('userName').innerText = `Name: ${user.name}`;
        document.getElementById('userEmail').innerText = `Email: ${user.email}`;
        document.getElementById('userLevel').innerText = `Role: ${user.role}`;
        document.getElementById('ModalDetails').innerHTML = "Edit User";
        document.getElementById('userModal').classList.add('active');
    } catch (error) {
        console.error('Error fetching user details:', error);
        alert('Failed to load user details');
    }
}

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }

    try {
        const response = await fetch(`/admin/user/${userId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            // Refresh the page to show updated user list
            window.location.reload();
        } else {
            const data = await response.json();
            alert(data.message || 'Failed to delete user');
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user');
    }
}

async function showUserDetails(userId) {
    try {
        const response = await fetch(`/admin/user/${userId}`);
        const user = await response.json();
        
        document.getElementById('ModalDetails').innerHTML = "User Details";
        document.getElementById('userName').innerText = `Name: ${user.name}`;
        document.getElementById('userEmail').innerText = `Email: ${user.email}`;
        document.getElementById('userLevel').innerText = `Role: ${user.role}`;
        document.getElementById('userModal').classList.add('active');
    } catch (error) {
        console.error('Error fetching user details:', error);
        alert('Failed to load user details');
    }
}

function toggleAllUsers() {
    const mainCheckbox = document.getElementById('selectAllUsers');
    const checkboxes = document.querySelectorAll('.user-checkbox:not([disabled])');
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = mainCheckbox.checked;
    });
}

async function deleteSelectedUsers() {
    const selectedUsers = Array.from(document.querySelectorAll('.user-checkbox:checked')).map(cb => cb.value);
    
    if (selectedUsers.length === 0) {
        alert('Please select users to delete');
        return;
    }

    if (!confirm(`Are you sure you want to delete ${selectedUsers.length} selected users?`)) {
        return;
    }

    try {
        // Create an array of delete promises
        const deletePromises = selectedUsers.map(userId => 
            fetch(`/admin/user/${userId}`, {
                method: 'DELETE'
            }).then(res => res.json())
        );

        // Wait for all deletions to complete
        const results = await Promise.all(deletePromises);
        
        // Count successful deletions
        const successCount = results.filter(result => !result.error).length;
        
        if (successCount > 0) {
            alert(`Successfully deleted ${successCount} users`);
            // Instead of reloading page, fetch and update users list
            const response = await fetch('/admin/GetUsers');
            const users = await response.json();
            updateUsersList(users);
            
            // Reset select all checkbox
            document.getElementById('selectAllUsers').checked = false;
        } else {
            alert('No users were deleted. They might be admins or already deleted.');
        }
    } catch (error) {
        console.error('Error deleting users:', error);
        alert('Failed to delete some or all users. Please try again.');
    }
}

function updateUsersList(users) {
    const userList = document.getElementById('userList');
    userList.innerHTML = users.map(user => `
        <tr>
            <td style="text-align: center;">
                <input type="checkbox" class="user-checkbox" value="${user._id}" ${user.role === 'Admin' ? 'disabled' : ''}>
            </td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>${user.isModerator ? 'Moderator' : 'Regular User'}</td>
            <td class="action-buttons">
                <button class="edit-btn" onclick="editUser('${user._id}')">✏️ Edit</button>
                <button class="delete-btn" onclick="deleteUser('${user._id}')">🗑️ Delete</button>
                <button class="details-btn" onclick="showUserDetails('${user._id}')">ℹ️ Details</button>
            </td>
        </tr>
    `).join('');
}


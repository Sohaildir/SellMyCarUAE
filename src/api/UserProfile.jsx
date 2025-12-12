import {BASE_URL, UserProfile} from '../constant/Constant';

// =============== User Login API Function =======================
export const userLogin = async ({email, password, setShowModal}) => {
  try {
    // setShowModal(true);
    var uri = `${UserProfile}/Buyer_Login?userName=${email}&userPassword=${password}`;

    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    const json = await response.json();
   

    return {data: json};
  } catch (error) {
    console.log('Login API error', error);
    throw error;
  } finally {
    setShowModal(false);
  }
};
// ===============End of User Login API Function =======================

// ====================Bussiness Registration==============================
export const bussinessRegistration = async (
  businessName,
  buyerName,
  phone,
  email,
  designation,
  password,
  businessAddress,
) => {
  let updatePhone = '+971' + phone;
  try {
    const response = await fetch(
      `${BASE_URL}${UserProfile}/Bussiness_Registration`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bussinessID: 0,
          buyerID: 0,
          roleID: 2,
          bussinessName: businessName,
          buyerName: buyerName,
          buyerPhone: updatePhone,
          buyerEmail: email,
          designation: designation,
          buyerPassword: password,
          buyerAddress: businessAddress,
          buyerCity: '',
          buyerDistrict: '',
          buyerCountry: 'Bahrain',
          inActive: false,
          remarks: '',
          userID: 0,
        }),
      },
    );

    const data = await response.json();
   
    return {data: data};
  } catch (error) {
    console.error('Error registering user:', error);
    // Alert.alert('Error:', 'Failed to register user. Please try again.');
  }
};

// ===================End of Business Registration=========================

// ========================Buyer Registration===============================

export const buyerRegistration = async ({
  id,
  businessName,
  name,
  designation,
  phone,
  email,
  password,
  setLoading,
}) => {
  let updatePhone = '+971' + phone;
  try {
    const buyerRegistrationCall = await fetch(
      `${BASE_URL}${UserProfile}/buyer_Registration`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          buyerID: 0,
          bussinessID: id.data,
          bussinessName: businessName,
          roleID: 2,
          buyerName: name,
          designation: designation,
          buyerPhone: updatePhone,
          buyerEmail: email,
          isEmailVerified: true,
          buyerPassword: password,
          buyerAddress: '',
          buyerCity: '',
          buyerDistrict: '',
          buyerCountry: 'Bahrain',
          inActive: false,
          remarks: '',
          userID: 0,
        }),
      },
    );
    const buyerID = await buyerRegistrationCall.json();
    setLoading(false);
    return {buyerID: buyerID};

    // Process the response from the second API as needed
  } catch (error) {
    console.error('Error calling second API:', error);
  } finally {
    // setLoading(false); // Set loading state to false
    // console.log("Finally called")
  }
};

// =============== End of Buyer Registration ============================

//=================== Verification Code ==============================
export const verificationCodeApi = async ({buyerId, verification}) => {

  var uri = `${UserProfile}/Verify_BuyerEmail`;
  const response = await fetch(BASE_URL + uri, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      buyerID: buyerId,
      pinCode: verification,
    }),
  });

  const json = await response.json();

  console.log('Json response is :' + json);

  return {statusCode: response.status, data: json};
};

// ================End of Verification Code=============================

//============== Verify Token==========================

export const verifyToken = async token => {

  const uri = `${UserProfile}/VerifyToken`;
  try {
    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const json = await response.json();
    return { result: json };

  } catch (error) {
    console.error("Error during API call:", error);
    throw error;
  }
};

//============== End of Verify Token==========================

// ================ add User Log ===================================

export const addUserLog = async ({buyerID, userDeviceType, usermac, token,inActive,jwtToken}) => {
  try {
    var uri = `${UserProfile}/add_UserLog`;
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + jwtToken
      },
      body: JSON.stringify({
        userID: buyerID,
        tokenID: token,
        usermac: usermac,
        userDeviceType: userDeviceType,
        inActive:inActive
      }),
    });
    const json = await response.json();

  

    return {log_data: json};
  } catch (error) {
    console.log('User Log API Error', error);
  }
};

// =============== End of Add User Log ===============================

//============== Update User Log==========================
export const updateUserLog = async ({buyerID, usermac}) => {
  var uri = `${UserProfile}/InActivate_UserLog?userID=${buyerID}&usermac=${usermac}`;
  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  const json = await response.json();
  return {log_statusCodeUpdate: response.status, log_data_update: json};
};
//============== End of Update User Log==========================

//============== Update User Log==========================
export const InActivate_UserLog = async ({ buyerID, usermac }) => {


  const uri = `${UserProfile}/InActivate_UserLog?userID=${buyerID}&usermac=${usermac}`;
 

  try {
      const response = await fetch(BASE_URL + uri, {
          method: 'GET',
          headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
          },
      });

      const text = await response.text(); // Get the raw response text
     

      // Try to parse the JSON if the response is not empty
      const json = text ? JSON.parse(text) : null;
      return { data: json };
  } catch (error) {
      console.error("Error in API call:", error);
      return { data: null };
  }
};

//============== End of Update User Log==========================



// ================ Change Password ===================================

export const ChangePasswordAPI = async ({
  buyerID,
  newPassword,
  oldPassword,
  JWTToken
}) => {
 
  try {
    var uri = `${UserProfile}/ChangeDealerPassword`;
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + JWTToken,

      },
      body: JSON.stringify({
        userID: buyerID,
        userRoleID: 2,
        userPassword: newPassword,
        oldPassword: oldPassword,
      }),
    });
    const json = await response.json();

    

    return {data: json};
  } catch (error) {
    console.log(
      'Change Password API Error, Please Contact Adminstrator ',
      error,
    );
  }
};

// =============== End of Change Password ===============================

//============== Get User Role ==========================
export const GetAllUserRoles = async ({buyerID,JWTToken}) => {
  var uri = `${UserProfile}/Get_All_UserRoles?UserID=${buyerID}`;
  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + JWTToken,

    },
  });

  const json = await response.json();
  return {statusCode: response.status, userRolesData: json};
};
//============== End of Get User Role ==========================

// ========================Buyer Registration by Dealer===============================

export const buyerRegistrationByDealer = async ({
  bussinessID,
  buyerID,
  name,
  email,
  phone,
  designation,
  password,
  roleId,
  remarks,
  inActive,
  JWTToken
}) => {
 
  try {
    const buyerRegistrationCall = await fetch(
      `${BASE_URL}${UserProfile}/buyer_Registration`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + JWTToken,

        },
        body: JSON.stringify({
          buyerID: buyerID,
          bussinessID: bussinessID,
          roleID: roleId,
          buyerName: name,
          designation: designation,
          buyerPhone: phone,
          buyerEmail: email,
          isEmailVerified: true,
          buyerPassword: password,
          buyerAddress: '',
          buyerCity: '',
          buyerDistrict: '',
          buyerCountry: 'BAHRAIN',
          inActive: inActive,
          isBlocked: false,
          isApproved: false,
          remarks: remarks,
          userID: 0,
        }),
      },
    );
    const userData = await buyerRegistrationCall.json();
 
    return {userData: userData};
    // Process the response from the second API as needed
  } catch (error) {
    console.error('Error in User Registration by Dealer:', error);
  } finally {
  }
};
// =============== End of Buyer Registration by Dealer ============================

//============== Get Business All Users ==========================
export const GetBusinessAllUsers = async ({bussinessID, buyerID,JWTToken}) => {
  var uri = `${UserProfile}/GetBussiness_AllUsers?bussinessID=${bussinessID}&userID=${buyerID}`;
  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + JWTToken,

    },
  });

  const json = await response.json();
  return {statusCode: response.status, userRolesData: json};
};
//============== End of Get Business All Users ==========================

//=================== Forgot Password Code ==============================
export const forgotPasswordAPI = async ({forgotEmail}) => {
 
  var uri = `${UserProfile}/Buyer_ForgetPassword`;
  const response = await fetch(BASE_URL + uri, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      buyerEmail: forgotEmail,
    }),
  });

  const json = await response.json();
  return {statusCode: response.status, data: json};
};

// ================End of Forgot Password Code=============================

//============== Get Dealer Profile ==========================
export const GetDealerProfile = async ({buyerID,JWTToken}) => {
  try {
    var uri = `${UserProfile}/GetDealerProfile?userID=${buyerID}`;
    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + JWTToken,

      },
    });

    const json = await response.json();
    return {statusCode: response.status, data: json};
  } catch (error) {
    return {statusCode: error};
  }
};
//============== End of Get Dealer Profile ==========================

//=================== Update Dealer Profile ==============================
export const updateDealerProfileAPI = async ({
  buyerID,
  fullName,
  designation,
  phone,
  JWTToken
}) => {
  try {
    var uri = `${UserProfile}/UpdateDealerProfile`;
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + JWTToken,

      },
      body: JSON.stringify({
        buyerID: buyerID,
        buyerName: fullName,
        designation: designation,
        buyerPhone: phone,
      }),
    });

    const json = await response.json();
    return {statusCode: response.status, data: json};
  } catch (error) {
    return {statusCode: error};
  }
};

// ================End of Update Dealer Profile =============================

export const saveBuyerFeedback = async (
  name,
  email,
  phone,
  businessName,
  message,
  JWTToken
) => {
  try {
    var uri = `${UserProfile}/SaveBuyerFeedBack`;
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + JWTToken,

      },
      body: JSON.stringify({
        fullName: name,
        businessName: businessName,
        emailAddress: email,
        phoneNo: phone,
        feedBackMessage: message,
        actorType: 'DEALER',
      }),
    });

    const json = await response.json();
    return {result: json};
  } catch (error) {
    return {statusCode: error};
  }
};

// ================End of Update Dealer Profile =============================

import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import LogoSvg from '../../../assets/svg/DashboardLogo.jsx';
import NotificatoinIcon from '../../../assets/svg/NotificationIcon.jsx';
import styles from './dashboardheader.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {getCountSeenNotification} from '../../../api/Notification.jsx';
import {InActivate_UserLog} from '../../../api/UserProfile.jsx';
import Support from '../home/homeCommon/Support.jsx';

// Icons
import Setting from '../../../assets/svg/SettingIcon.jsx';
import SupportIcon from '../../../assets/svg/SupportIcon.jsx';
import MultiUsers from 'react-native-vector-icons/FontAwesome6.js';
import FeedBackIcon from '../../../assets/svg/FeedBackIcon.jsx';
import Profile from '../../../assets/svg/NameIcon.jsx';
import RightArrow from '../../../assets/svg/RightArrow.jsx';
import LogoutArrow from '../../../assets/svg/LogoutArrow.jsx';
import CloseIcon from 'react-native-vector-icons/AntDesign.js';
import ProfileIcon from 'react-native-vector-icons/FontAwesome6.js';
import ChangePasswordIcon from 'react-native-vector-icons/MaterialIcons.js';
import {notificationColor} from '../../../utils/color.js';
// Utility function to calculate font size based on device width
const {width: deviceWidth, height: deviceHeight} = Dimensions.get('window');
const baseWidth = 375; // Base width for standard scaling (iPhone 6/7/8)
const baseHeight = 667; // Base height for standard scaling (iPhone 6/7/8)
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight); // Use the smaller scale for better proportionality

const normalizeFontSize = size => {
  if (deviceWidth >= 768) {
    // Consider 768 as a breakpoint for tablets
    return Math.round(size * scale * 1); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};

// Utility function to calculate chart size based on device dimensions
const normalizeChartSize = size => {
  if (deviceWidth >= 768) {
    return Math.round(size * scale * 1);
  } else {
    return Math.round(size * scale);
  }
};
const DashboardHeader = () => {
  // modal for setting
  const [modalVisible, setModalVisible] = useState(false);

  // modal for profile
  const [modalVisible1, setModalVisible1] = useState(false);

  const [count, setCount] = useState(0);
  const [buyerName, setBuyerName] = useState('');

  const getCountSeenNotificationFun = async () => {
    const userID = await AsyncStorage.getItem('buyerID');
    const usermac = await AsyncStorage.getItem('usermac');
    const buyerName = await AsyncStorage.getItem('buyerName');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    setBuyerName(buyerName);
    const {statusCode, data} = await getCountSeenNotification({
      userID,
      usermac,
      JWTToken,
    });

    if (statusCode === 200 && data > 0) {
      setCount(data);
    } else {
      setCount(0);
    }
  };

  


  // Call when screen switch
  useFocusEffect(
    React.useCallback(() => {
      getCountSeenNotificationFun();
      const intervalId = setInterval(() => {
        getCountSeenNotificationFun();
      }, 60000); // 60000 milliseconds = 1 minute

      // Clear the interval on screen blur or unmount
      return () => clearInterval(intervalId);
    }, []),
  );

  // ====================== Logout Dealer ==================================
  const logout = async () => {
    try {
      const buyerIDString = await AsyncStorage.getItem('buyerID');
      const buyerID = parseInt(buyerIDString, 10); // The second argument is the radix (base 10)

      const usermac = await AsyncStorage.getItem('usermac');
    
      const {data} = await InActivate_UserLog({buyerID, usermac});
    
      await AsyncStorage.multiRemove([
        'buyerID',
        'userID',
        'usermac',
        'buyerName',
        'buyerPhone',
        'bussinessName',
        'JWTToken',
      ]);

      navigation.navigate('signin');
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
    }
  };
  // ========================= End of Buyer Logout Function ==============================

  // ================= Color Map for Each User differently ==========================

  const getColorForChar = char => {
    const colorMap = {
      A: '#FF5733', // Red
      B: '#c3cF57', // Green
      C: '#3357FF', // Blue
      D: '#FF33A5', // Pink
      E: '#FF8333', // Orange
      F: '#33FFF5', // Cyan
      G: '#FF33D4', // Magenta
      H: '#3383FF', // Light Blue
      I: '#A533FF', // Purple
      J: '#33FF8D', // Light Green
      K: '#FF5733', // Red
      L: '#33FF57', // Green
      M: '#3357FF', // Blue
      N: '#FF33A5', // Pink
      O: '#FF8333', // Orange
      P: '#33FFF5', // Cyan
      Q: '#FF33D4', // Magenta
      R: '#3383FF', // Light Blue
      S: '#A533FF', // Purple
      T: '#33FF8D', // Light Green
      U: '#FF5733', // Red
      V: '#33FF57', // Green
      W: '#3357FF', // Blue
      X: '#FF33A5', // Pink
      Y: '#FF8333', // Orange
      Z: '#33FFF5', // Cyan
      default: 'gray',
    };

    // Return the color based on the first character, default to 'gray' if not found
    return colorMap[char.toUpperCase()] || colorMap['default'];
  };

  // const firstChar = buyerName?.charAt(0) ?? '';
  const firstChar = buyerName?.slice(0, 2).toUpperCase() ?? '';
  const backgroundColor = getColorForChar(firstChar);

  // ====================== End of Color Map for user =================================

  const navigation = useNavigation();
  return (
    <>
      <View style={styles.container}>
        <View
          style={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          }}>
          <LogoSvg style={styles.logoImage} />
        </View>
        <View>
          <View style={styles.profileArea}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setModalVisible(true)}>
              <View
                style={[
                  styles.notificationBox,
                  {
                    width: normalizeChartSize(45),
                    height: normalizeChartSize(45),
                  },
                ]}>
                <Setting />
              </View>
            </TouchableOpacity>

           

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate('notification', {extraParam: 'Home'})
              }>
              <View
                style={[
                  styles.notificationBox,
                  {
                    width: normalizeChartSize(45),
                    height: normalizeChartSize(45),
                  },
                ]}>
                {count > 0 ? (
              count > 99 ? (
                <Text style={styles.notificationCount1}>{99}+</Text>
              ) : (
                <Text style={styles.notificationCount}>{count}</Text>
              )
            ) : null}
                <NotificatoinIcon />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setModalVisible1(true)}>
              <View
                style={[
                  styles.notificationBox,
                  {
                    // backgroundColor: backgroundColor,
                    backgroundColor: notificationColor,
                    width: normalizeChartSize(45),
                    height: normalizeChartSize(45),
                  },
                ]}>
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: normalizeChartSize(15),
                  }}>
                  {firstChar}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Modal Setting */}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.modalView}>
          <View style={styles.settingsHeader}>
            <Text style={[styles.modalText, {fontSize: normalizeFontSize(15)}]}>
              Settings
            </Text>

            <TouchableOpacity onPress={() => setModalVisible(!modalVisible)}>
              <Text style={styles.modalText}>
                <CloseIcon name="closecircleo" size={normalizeFontSize(25)} />
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.supportWrapper}>
            <Support
              icon={
                <MultiUsers
                  name="users"
                  size={normalizeFontSize(20)}
                  style={{marginTop: normalizeFontSize(5)}}
                  color="#575757"
                />
              }
              title="Users"
              desc="You can add New User to your business"
              pressName="Users"
              closedModel={setModalVisible}
            />

            <Support
              icon={<SupportIcon />}
              title="Help And Support"
              desc="SellmycarBH customer help & support area"
              pressName="helpcenter"
              closedModel={setModalVisible}
            />

            <Support
              icon={<FeedBackIcon />}
              title="Feedback"
              desc="Help us improve"
              pressName="feedback"
              closedModel={setModalVisible}
            />

            {/* <Support
              icon={<LanguageIcon />}
              title="Language"
              desc="English"
              pressName="language"
              closedModel={setModalVisible}
            /> */}
          </View>
        </View>
      </Modal>

      {/* end of Setting modal */}

      {/* Profile Modal */}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible1}
        onRequestClose={() => {
          setModalVisible1(!modalVisible1);
        }}>
        <View style={styles.modalView}>
          <View style={styles.settingsHeader}>
            <Text style={[styles.modalText, {fontSize: normalizeFontSize(15)}]}>
              User Account
            </Text>

            <TouchableOpacity onPress={() => setModalVisible1(!modalVisible1)}>
              <Text style={styles.modalText}>
                <CloseIcon name="closecircleo" size={normalizeFontSize(25)} />
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.supportWrapper,
              {
                backgroundColor: '#fff',
                width: '80%',
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: '#f1f1f1',
                borderWidth: 0.5,
                marginTop: 0,
                borderRadius: 15,
                elevation: 2,
                gap: 5,
                padding: 0,
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                setModalVisible1(false);
                navigation.navigate('Profile');
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 5,
                  borderRadius: 5,
                  // backgroundColor:'orange',
                  width: '100%',
                }}>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    padding: 8,
                    gap: 5,
                    borderRadius: 5,
                  }}>
                  <ProfileIcon
                    name="user-tie"
                    size={normalizeFontSize(15)}
                    style={{color: '#000'}}
                  />
                  <Text
                    style={{color: '#000', fontSize: normalizeFontSize(11)}}>
                    Edit Profile
                  </Text>
                </View>
                <View style={{marginRight: 10}}>
                  <RightArrow />
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.supportWrapper,
              {
                backgroundColor: '#fff',
                width: '80%',
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: '#f1f1f1',
                borderWidth: 0.5,
                marginTop: 0,
                borderRadius: 15,
                elevation: 2,
                gap: 5,
                padding: 3,
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                setModalVisible1(false);
                navigation.navigate('ChangePassword');
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 5,
                  borderRadius: 5,
                  // backgroundColor:'orange',
                  width: '100%',
                }}>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    padding: 8,
                    gap: 5,
                    borderRadius: 5,
                  }}>
                  <ChangePasswordIcon
                    name="password"
                    size={normalizeFontSize(15)}
                    style={{color: '#000'}}
                  />
                  <Text
                    style={{color: '#000', fontSize: normalizeFontSize(11)}}>
                    Change Password
                  </Text>
                </View>
                <View style={{marginRight: 10}}>
                  <RightArrow />
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.supportWrapper,
              {
                backgroundColor: '#fff',
                width: '80%',
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: '#f1f1f1',
                borderWidth: 0.5,
                marginTop: 0,
                borderRadius: 15,
                elevation: 2,
                gap: 5,
                padding: 3,
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                setModalVisible1(false);
                logout();
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 5,
                  borderRadius: 5,
                  // backgroundColor:'orange',
                  width: '100%',
                }}>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    padding: 8,
                    gap: 5,
                    borderRadius: 5,
                  }}>
                  <LogoutArrow />
                  <Text
                    style={{color: '#FF6969', fontSize: normalizeFontSize(11)}}>
                    Log Out
                  </Text>
                </View>
                <View style={{marginRight: 10}}>
                  <RightArrow />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* end of Profile modal */}

      <View style={styles.welcomeMsg}>
        <Text
          style={[
            styles.textBrown,
            styles.welcomeText,
            {
              fontFamily: 'Poppins-Medium',
              marginTop: 5,
              fontSize: normalizeFontSize(14),
            },
          ]}>
          WELCOME{' '}
          <Text
            style={{
              color: '#575757',
              fontFamily: 'Poppins-Medium',
              // fontWeight: '600',
            }}>
            {buyerName ? buyerName : 'No Name'}
          </Text>{' '}
        </Text>
      </View>
    </>
  );
};

export default DashboardHeader;

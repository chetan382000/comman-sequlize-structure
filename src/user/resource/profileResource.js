import { baseUrl } from "../../common/config/constant.config.js";

class ProfileResource {
  constructor(data) {
    this.id = data.id;
    this.firstName = data.firstName || null;
    this.lastName = data.lastName || null;
    this.countryCode = data.countryCode || null;
    this.mobileNumber = data.mobileNumber || null;
    this.email = data.email || null;
    this.profileImage = data.profileImage ? baseUrl(`/profile/${data.profileImage}`) : null;
    this.role = data.role;
    this.isVerified = data.isVerified ? true : false;
    this.isProfileCompleted = data.isProfileCompleted ? true : false;
    this.isEnableNotification = data.isEnableNotification ? true : false;
    this.isBlocked = data.isBlocked ? true : false;
    this.blockedReason = data.blockedReason || null;

    if (data.role == 1) {
      this.currentLocation = data.currentLocation || null;
      this.lat = data.lat || null;
      this.long = data.long || null;
    }
  }
}

export default ProfileResource;

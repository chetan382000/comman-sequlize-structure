import { baseUrl } from "../../common/config/constant.config.js";

class getUserResource {
    constructor(data) {
        // common fields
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

        if (data.role == 1) {
            // customer-specific fields
            this.currentLocation = data.currentLocation || null;
            this.lat = data.lat || null;
            this.long = data.long || null;
        }

        if (data.role == 2) {
            // seller-specific fields — store data comes from Stores model
            // populated when store is included in the query
            this.store = data.store || null;
        }
    }
}

export default getUserResource;

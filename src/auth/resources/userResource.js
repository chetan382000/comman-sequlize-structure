import { baseUrl } from "../../common/config/constant.config.js";

class getUserResource {
    constructor(data) {
        this.id = data.id;
        this.firstName = data.firstName || null;
        this.lastName = data.lastName || null;
        this.countryCode = data.countryCode || null;
        this.mobileNumber = data.mobileNumber || null;
        this.email = data.email || null;
        this.profileImage = data.profileImage ? baseUrl(`/profile/${data.profileImage}`) : null;
        this.isVerified = data.isVerified ? true : false;
    }
}

export default getUserResource;

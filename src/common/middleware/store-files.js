import fs from "fs";
import multer from "multer";

const storeFiles = (destination, fieldNames) => async (req, res, next) => {
    return new Promise((resolve, reject) => {
        const multerStorage = multer.diskStorage({
            destination: (req, file, cb) => {
                fs.mkdirSync(destination, { recursive: true });
                cb(null, destination);
            },
            filename: (req, file, cb) => {
                const ext = file.originalname.split(".").pop();
                const uniquePrefix = Date.now() + "-" + Math.round(Math.random() * 1e9);
                cb(null, `${uniquePrefix}-${file.originalname}`);
            },
        });

        const upload = multer({ storage: multerStorage }).fields(
            fieldNames.map((fieldName) => ({ name: fieldName }))
        );

        upload(req, res, (err) => {
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    })
    .then(() => next())
    .catch((err) => {
        console.log(err);
    });
};

export default storeFiles;

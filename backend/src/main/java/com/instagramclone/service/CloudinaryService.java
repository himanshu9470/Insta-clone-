package com.instagramclone.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CloudinaryService {

    private final Cloudinary cloudinary;

    @Value("${cloudinary.cloud-name}")
    private String cloudName;

    /**
     * Upload an image to Cloudinary and return the secure URL
     */
    @SuppressWarnings("unchecked")
    public String uploadImage(MultipartFile file, String folder) throws IOException {
        if ("YOUR_CLOUD_NAME".equals(cloudName)) {
            System.err.println("WARNING: Cloudinary cloud-name is missing! Using mock image URL.");
            return "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg";
        }

        Map<String, Object> uploadResult = cloudinary.uploader().upload(
                file.getBytes(),
                ObjectUtils.asMap(
                        "folder", "instagram-clone/" + folder,
                        "resource_type", "image",
                        "transformation", "c_limit,w_1080,h_1080,q_auto"
                )
        );
        return (String) uploadResult.get("secure_url");
    }

    /**
     * Delete an image from Cloudinary by its public ID
     */
    public void deleteImage(String publicId) throws IOException {
        cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
    }
}

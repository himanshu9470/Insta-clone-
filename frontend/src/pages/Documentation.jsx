import React from 'react';
import { useParams } from 'react-router-dom';
import '../styles/Documentation.css';

const docContent = {
  about: { title: 'About Us', content: <p>Welcome to our platform. We are a social media application designed to bring people together through photos and moments.</p> },
  blog: { title: 'Blog', content: <p>Read the latest news and updates from our development team.</p> },
  jobs: { title: 'Jobs', content: <p>Join our team! We are currently looking for passionate engineers and designers.</p> },
  help: { title: 'Help Center', content: <p>Need help? Browse our FAQs or contact our support team.</p> },
  api: { title: 'API Documentation', content: <p>Integrate with our platform using our comprehensive REST API.</p> },
  privacy: { 
    title: 'Privacy Policy', 
    content: (
      <div className="long-form-content">
        <h3>1. Information We Collect</h3>
        <p>We collect information you provide directly to us when you create an account, update your profile, and share content (photos, captions, and comments). We also automatically collect certain information about your device and how you interact with our platform.</p>
        
        <h3>2. How We Use Your Information</h3>
        <p>We use the information we collect to provide, maintain, and improve our services. This includes personalizing your feed, suggesting accounts to follow, and ensuring the security of our platform.</p>
        
        <h3>3. Sharing of Information</h3>
        <p>We do not sell your personal information. We may share your information with third-party service providers who perform services on our behalf (such as cloud hosting providers), or when required by law.</p>
        
        <h3>4. Data Security</h3>
        <p>We implement appropriate technical and organizational measures designed to protect your personal information against accidental or unlawful destruction, loss, alteration, and unauthorized disclosure.</p>

        <h3>5. Your Rights</h3>
        <p>You have the right to access, correct, or delete your personal data. You can manage your information directly through your account settings or by contacting our support team.</p>
      </div>
    ) 
  },
  terms: { 
    title: 'Terms of Service', 
    content: (
      <div className="long-form-content">
        <h3>1. Acceptance of Terms</h3>
        <p>By creating an account and using our platform, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our application.</p>
        
        <h3>2. User Conduct</h3>
        <p>You are solely responsible for your conduct and any data, text, files, information, usernames, images, graphics, photos, profiles, links, and other content or materials that you submit, post, or display on or via our service. You agree not to post violent, nude, partially nude, discriminatory, unlawful, infringing, hateful, pornographic, or sexually suggestive photos or other content.</p>
        
        <h3>3. Intellectual Property</h3>
        <p>We do not claim ownership of any content that you post on or through the service. However, by posting content, you grant us a non-exclusive, fully paid and royalty-free, transferable, sub-licensable, worldwide license to use the content that you post.</p>
        
        <h3>4. Account Termination</h3>
        <p>We reserve the right to modify or terminate your access to the service for any reason, without notice, at any time, and without liability to you. You can deactivate your account by contacting support.</p>
        
        <h3>5. Changes to Terms</h3>
        <p>We reserve the right to alter these Terms of Service at any time. If the alterations constitute a material change to the Terms of Service, we will notify you via the application or email.</p>
      </div>
    ) 
  },
  locations: { title: 'Locations', content: <p>Discover popular locations and places shared by our community.</p> },
  popular: { title: 'Popular Accounts', content: <p>Check out the most followed and trending accounts.</p> },
  lite: { title: 'Instagram Lite', content: <p>Information about our lightweight version of the app.</p> },
  ai: { title: 'Meta AI', content: <p>Learn about how we use Artificial Intelligence to improve your experience.</p> },
  threads: { title: 'Threads', content: <p>Connect through text-based conversations.</p> },
  'contact-uploading': { title: 'Contact Uploading', content: <p>Information regarding how we handle your contacts.</p> },
  verified: { title: 'Meta Verified', content: <p>Learn how to get a verified badge on your profile.</p> }
};

const Documentation = () => {
  const { topic } = useParams();
  const data = docContent[topic] || { title: 'Page Not Found', content: 'The document you are looking for does not exist.' };

  return (
    <div className="documentation-container">
      <div className="documentation-content">
        <h1>{data.title}</h1>
        {data.content}
      </div>
    </div>
  );
};

export default Documentation;

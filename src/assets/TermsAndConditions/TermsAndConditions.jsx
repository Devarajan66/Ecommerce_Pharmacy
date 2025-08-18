import React from 'react';
import './TermsAndConditions.css';
import NavBar from '../HomePage/NavBar';
import Footer from '../Footer/Footer.jsx';

const TermsAndConditions = () => {
  return (
    <div>
    <div className="terms-container">
        <NavBar />
      <div className="terms-box" style={{marginTop : '100px'}}>
        <h1>Terms and Conditions</h1>
        <p>Last updated: May 3, 2025</p>

        <section>
          <h2 style={{textAlign : 'left'}}>1. Introduction</h2>
          <p>
          Welcome to Pharmula. These Terms and Conditions ("Terms") govern your use of our website, mobile applications, and related services (collectively, the "Service"). By accessing or using the Service, you agree to comply with and be legally bound by these Terms. If you do not agree, please do not use the Service. Pharmula reserves the right to modify these Terms at any time, and continued use of the Service constitutes acceptance of any updates. It is your responsibility to review these Terms regularly. These Terms apply to all users, including visitors, registered users, and anyone accessing the Service.
          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>2. Eligibility</h2>
          <p>
          To use Pharmula, you must be at least 18 years old or using the platform under the supervision of a parent or legal guardian. By accessing or using our services, you confirm that you meet these requirements. Additionally, you agree that all information you provide to Pharmula is accurate, complete, and truthful. Misrepresentation of any kind may result in suspension or termination of your account. We reserve the right to verify your information and take appropriate action if any discrepancies are found. Ensuring the accuracy of your personal details helps us provide you with safe and effective service.
          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>3. Medical Disclaimer</h2>
          <p>
          Pharmula is intended for informational and support purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. The content provided through our platform should not be used to make healthcare decisions without consulting a qualified healthcare provider. Always seek the advice of your doctor, pharmacist, or other licensed medical professional before taking any medication, altering your treatment plan, or starting a new health regimen. Never disregard or delay professional medical advice based on information obtained from Pharmula. Your health and safety are our priority, and professional guidance is essential for proper care and treatment.
          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>4. Prescription Medicines</h2>
          <p>
          Certain medications available on Pharmula require a valid prescription from a certified medical practitioner, in compliance with applicable laws and regulations. By purchasing these prescription-only medicines through our platform, you agree to provide a valid and current prescription when requested. Pharmula reserves the right to verify the authenticity of any prescription submitted and to cancel or withhold orders if a valid prescription is not provided. Supplying false or misleading prescription information is strictly prohibited and may result in account suspension or legal action. Your cooperation ensures safe and lawful access to necessary medications and supports responsible pharmaceutical practices.
          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>5. User Responsibilities</h2>
          <ul>
            <li>Provide accurate information during registration and purchases.</li>
            <li>Keep your login credentials confidential.</li>
            <li>Use the platform only for lawful purposes.</li>
          </ul>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>6. Payment and Billing</h2>
          <p>
          All transactions made through Pharmula are processed using secure and encrypted payment systems to protect your personal and financial information. By using our platform, you agree to pay all charges incurred under your account, including the cost of products, applicable taxes, and any shipping or handling fees. It is your responsibility to ensure that your payment information is accurate and up to date. Pharmula reserves the right to cancel or delay orders if payment is not successfully processed. Unauthorized use of your account or payment method must be reported immediately to prevent potential misuse or fraudulent activity.          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>7. Shipping and Returns</h2>
          <p >
          Pharmula currently ships products across India, with delivery times varying based on your location, courier services, and product availability. We strive to ensure timely and efficient deliveries; however, occasional delays may occur due to unforeseen circumstances. While we aim for customer satisfaction, certain medications may not be eligible for return or exchange due to safety, hygiene, or regulatory restrictions. Please review our return policy carefully before placing an order. If you have concerns about a specific product or shipment, our customer support team is available to assist you with any questions or issues related to your delivery          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>8. Account Termination</h2>
          <p>
          Pharmula reserves the right to suspend or permanently terminate user accounts that violate our Terms and Conditions, misuse our services, or engage in any form of fraudulent, illegal, or harmful activity. This includes, but is not limited to, providing false information, using invalid prescriptions, attempting unauthorized transactions, or disrupting the platform’s functionality. Such actions compromise the integrity and safety of our platform and will not be tolerated. Pharmula may take legal action where necessary and without prior notice. By using our services, you agree to comply with our policies and accept the consequences of violating any part of these Terms.
          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>9. Changes to Terms</h2>
          <p>
          Pharmula may update or modify these Terms and Conditions periodically to reflect changes in our services, legal requirements, or business practices. Any updates will be posted on our platform, and it is your responsibility to review them regularly. Continued use of Pharmula after such changes are made signifies your acceptance of the revised Terms. If you do not agree with the updated Terms, you should stop using the platform immediately. We recommend checking this page frequently to stay informed about your rights and obligations. Your ongoing use confirms your agreement to abide by the most current version of the Terms.          </p>
        </section>

        <section>
          <h2 style={{textAlign : 'left'}}>10. Contact Us</h2>
          <p>
          If you have any questions, concerns, or need further clarification regarding these Terms and Conditions, we encourage you to reach out to us. Our team is here to assist you and ensure your experience with Pharmula is safe, transparent, and satisfactory. You can contact us anytime at <a href="mailto:support@pharmula.in">support@pharmula.in</a>. We strive to respond promptly and provide the necessary support or guidance related to our services, policies, or your account. Open communication is important to us, and we welcome your feedback to help improve our platform and address any issues you may encounter while using Pharmula.          </p>
        </section>
      </div>
    </div>

    <Footer/>
    </div>
  );
};

export default TermsAndConditions;

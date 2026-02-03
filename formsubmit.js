/*
   Filename: formsubmit.js

   Purpose: The purpose of this program is to simply report on a
            successful completition of a valid Web form.

            When the form is submitted, the onsubmit event handler
            verifies that the form data is complete and valid.
            An alert box is displayed notifying the user.

            The event function returns a value of false so that the
            user does not have to continually retype test values
            in the survey form.


*/

window.onload = function() {
   // Form submission handler
   document.forms[0].onsubmit = function() {
      if (this.checkValidity()) {
         alert("Form has been submitted. Thank you.");
      }
      return false;  // Prevent form submission to keep the user on the page
   };
};
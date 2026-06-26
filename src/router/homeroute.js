const express = require('express');
const homecontroller = require('../controller/homecontroller');
const router = express.Router();




router.get('/',homecontroller.home);
router.get('/about',homecontroller.about);
router.get('/service',homecontroller.service);
router.get('/department',homecontroller.department);
router.get('/department-single',homecontroller.departmentSingle);
router.get('/submenu1',homecontroller.submenu1);
router.get('/submenu2',homecontroller.submenu2);
router.get('/doctor',homecontroller.doctor);
router.get('/doctor-single',homecontroller.doctorSingle);
router.get('/appoinment',homecontroller.appoinment);
router.get('/confirmation',homecontroller.confirmation);
router.get('/blog-sidebar',homecontroller.blogSidebar);
router.get('/blog-single',homecontroller.blogSingle);
router.get('/contact',homecontroller.contact);


module.exports = router
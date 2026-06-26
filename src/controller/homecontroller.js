

class homecontroller {
  home(req, res) {

    // const user={
    //     name:'webskitters',
    //     age:20,
    //     course:'nodejs',
    //     email:'g5rI3@example.com'
    // }
    res.render('index',{
        title:'home page',
        // data:user

    });
  }

  about(req, res) {
    res.render('about',{
        title:'about page'
    });
  }

  service(req, res) {
    res.render('service', {
      title: 'service page'
    });
  }

  department(req, res) {
    res.render('department', {
      title: 'department page'
    });
  }

  departmentSingle(req, res) {
    res.render('department-single', {
      title: 'department-single page'
    });
  }

  submenu1(req, res) {
    res.render('submenu1', {
      title: 'submenu 1 page'
    });
  }

  submenu2(req, res) {
    res.render('submenu2', {
      title: 'submenu 2 page'
    });
  }

  doctor(req, res) {
    res.render('doctor', {
      title: 'doctor page'
    });
  }

  doctorSingle(req, res) {
    res.render('doctor-single', {
      title: 'doctor single page'
    });
  }

  appoinment(req, res) {
    res.render('appoinment', {
      title: 'appoinment page'
    });
  }

  blogSidebar(req, res) {
    res.render('blog-sidebar', {
      title: 'blog sidebar page'
    });
  }

  blogSingle(req, res) {
    res.render('blog-single', {
      title: 'blog single page'
    });
  }

  contact(req, res) {
    res.render('contact', {
      title: 'contact page'
    });
  }

  confirmation(req, res) {
    res.render('confirmation', {
      title: 'confirmation page'
    });
  }
}

module.exports = new homecontroller();
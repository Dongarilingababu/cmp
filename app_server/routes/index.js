var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/index', function(req, res, next) {
  res.render('index', { title: 'Express index' });
});

router.get('/ others', function(req, res, next) {
  res.render('index', { title: 'Express others' });
});

router.get('/about', function(req, res, next) {
  res.render('index', { title: 'Express about' });
});

router.get('/price', function(req, res, next) {
  res.render('index', { title: 'Express price' });
});

module.exports = router;

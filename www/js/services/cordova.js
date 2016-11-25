angular.module('starter.services.cordova', [])
.factory('Camera',function(){})
.factory('Calendar',function($cordovaCalendar){

var createCalendar = function(){
    $cordovaCalendar.createCalendar({
        calendarName: 'Cordova Calendar',
        calendarColor: '#FF0000'
    }).then(function (result) {
        // success
    }, function (err) {
        // error
    });
}

var createEvent = function(){
    console.log('service create calendar');
    createCalendar();
    console.log('service make event');
    
      $cordovaCalendar.createEvent({
        title: 'Space Race',
        location: 'The Moon',
        notes: 'Bring sandwiches',
        startDate: new Date(2017, 0, 6, 18, 30, 0, 0, 0),
        endDate: new Date(2017, 1, 6, 12, 0, 0, 0, 0)
    }).then(function (result) {
        // success
    }, function (err) {
        // error
    });
};


return{
    createEvent : createEvent
}
});;
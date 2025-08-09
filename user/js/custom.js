// DATPICKER

$(function () {

    $('input[name="datefilter"]').daterangepicker({
        autoUpdateInput: false,
        opens: 'left',
        startDate: moment().startOf('hour'),
        locale: {
            cancelLabel: 'Clear'
        }
    });
});

$('input[name="datefilter"]').on('apply.daterangepicker', function (ev, picker) {
    $(this).val(picker.startDate.format('MM/DD/YYYY') + ' - ' + picker.endDate.format('MM/DD/YYYY'));
});

$('input[name="datefilter"]').on('cancel.daterangepicker', function (ev, picker) {
    $(this).val('');
});


$(document).ready(function () {
    $('.applyBtn').click(function () {
        $('input.right-panel-top-daterange').css("width", "210px");
    });
    $('.cancelBtn').click(function () {
        $('input.right-panel-top-daterange').css("width", "130px");
    });
});


// DATPICKER

// PRACTICE-LOCATION-FILTER

$(document).ready(function () {
    $('.nav-item i').click(function () {
        $(".nav-item-dropdown").not($(this).parent().parent().find(".nav-item-dropdown").toggleClass('active')).removeClass('active');
        event.stopPropagation();
    });
});

// PRACTICE-LOCATION-FILTER


// NAV

$(document).ready(function () {
    $('.header-hamburger button').click(function () {
        $('.side-nav').toggleClass('active');
        $('.right-panel').toggleClass('active');
        event.stopPropagation();
    });
});

// NAV

// FREQUENCY-DROPDOWN

$(document).ready(function () {
    $('.frequency-in button').click(function () {
        $('.frequency-in-list').slideToggle('fast');
        event.stopPropagation();
    });
    $(document).click(function () {
        $('.frequency-in-list').slideUp('fast');
        event.stopPropagation();
    });
    $('.frequency-in-list').click(function () {
        event.stopPropagation();
    });
});

// FREQUENCY-DROPDOWN


// PASSOWRD-HIDE-SHOW


$(function () {

    $('.eye').click(function () {
        if ($(this).hasClass('eye-close')) {
            $(this).removeClass('eye-close');
            $(this).addClass('eye-open');
            $(this).parent().parent().find('.password').attr('type', 'text');
        } else {
            $(this).removeClass('eye-open');
            $(this).addClass('eye-close');
            $(this).parent().parent().find('.password').attr('type', 'password');
        }
    });
});

// PASSOWRD-HIDE-SHOW


// VERIFICATION-CODE

$(".inputs").keyup(function () {
    if (this.value.length == this.maxLength) {
        $(this).next('.inputs').focus();
    }
    if (this.value.length == 0)
        $(this).prev('.inputs').focus();
});


// VERIFICATION-CODE
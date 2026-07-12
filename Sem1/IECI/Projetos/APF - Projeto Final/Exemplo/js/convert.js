
$(document).ready(function() {
    $('.btn-convert').click(function() {
        var cell = $(this).parent();
        var span = cell.find('.units');
        var text = span.text();
        var btn = $(this);

        if (!span.attr('data-original')) span.attr('data-original', text);

        if (text.includes("cm")) {
            // volta
            span.fadeOut(200, function() {
                $(this).text(span.attr('data-original')).fadeIn(200);
                $(this).removeClass('unit-converted');
            });
            btn.removeClass('btn-success').addClass('btn-default').html('<span class="glyphicon glyphicon-refresh"></span>');
        } else {
            // CONVERTE altura e peso
            var matches = text.match(/(\d+)'\s*(\d+)",\s*(\d+)\s*lbs/);
            if (matches) {
                var cm = Math.round((parseFloat(matches[1]) * 30.48) + (parseFloat(matches[2]) * 2.54));
                var kg = Math.round(parseFloat(matches[3]) * 0.453592);
                span.fadeOut(200, function() {
                    $(this).text(cm + " cm, " + kg + " kg").fadeIn(200);
                    $(this).addClass('unit-converted');
                });
                btn.removeClass('btn-default').addClass('btn-success').html('<span class="glyphicon glyphicon-repeat"></span>');
            }
        }
    });
});

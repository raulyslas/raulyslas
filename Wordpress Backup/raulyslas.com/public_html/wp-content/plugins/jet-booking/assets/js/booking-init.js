(function () {

	const {
		per_nights: perNights,
		css_url: cssUrl,
		post_id: postID,
		one_day_bookings: oneDayBookings,
		bace_price: bacePrice,
		seasonal_price: seasonalPrice,
		labels: labels,
		custom_labels: customLabels,
		weekly_bookings: weeklyBookings,
		week_offset: weekOffset,
	} = window.JetABAFData;

	const {
		start_of_week: startOfWeek,
		field_format: fieldFormat,
	} = window.JetABAFInput;

	let {
			booked_dates: excludedDates
		} = window.JetABAFData,
		separator = ' - ',
		picker,
		initialized = {
			JetEngine: false,
			JetFormBuilderMain: false
		},
		head = document.getElementsByTagName( 'head' )[0],
		link = document.createElement( 'link' );

	link.rel   = 'stylesheet';
	link.type  = 'text/css';
	link.href  = cssUrl;
	link.media = 'all';

	head.appendChild( link );

	let setDynamicPrice = function( field = false ) {
			jQuery( 'span[data-price-change="1"][data-post="' + postID + '"]' ).each( function() {
				let $this = jQuery( this ),
					period,
					price= bacePrice.price;

				if( $this.data('price-change') === 0 && field ){
					return;
				}

				if( ! field[0] ){
					period = {
						start: new Date().valueOf() / 1000,
						end: new Date().valueOf() / 1000,
					}
				} else {
					period = stringToTimestamp( field[0].value, separator, field.data('format') );
				}

				let periodRange = createRange( period.start, period.end ),
					curentSeason = {
						price: false,
						price_rates: [],
						weekend_price: [],
					},
					priceList = [],
					ratePriceList,
					weekendPriceList,
					priceType = $this.data( 'show-price' );

				if ( JSON.stringify( seasonalPrice ) !== JSON.stringify( {} ) ) {
					for ( let day of periodRange ) {
							for( let key in seasonalPrice ) {
								let start = parseInt( seasonalPrice[ key ].start ),
									end   = parseInt( seasonalPrice[ key ].end );

								if( day >= start && day <= end ){
									curentSeason = seasonalPrice[ key ];
								}
							}

					}
				}

				ratePriceList = bacePrice.price_rates.concat( curentSeason.price_rates ).map( function( el ) {
					return Number( el.value );
				});
				weekendPriceList = bacePrice.weekend_price.concat( curentSeason.weekend_price ).filter( function( el ) {
					return typeof el === 'number' ;
				});

				if( curentSeason.price ){
					priceList.push( Number( curentSeason.price ) )
				}

				priceList.push(
					Number( bacePrice.price ),
					...ratePriceList,
					...weekendPriceList,
				);

				switch ( priceType ){
					case 'min':
						price = Math.min( ...priceList );
					break;

					case 'max':
						price = Math.max( ...priceList );
					break;

					case 'range':
						price = `${ Math.min( ...priceList ) } - ${ Math.max( ...priceList ) }`
					break;

					default:
						price = curentSeason.price || bacePrice.price;
					break;
				}

				if ( $this.data( 'currency' ) ) {

					let currencyPosition = $this.data( 'currency-position' );

					if ( 'before' === currencyPosition ) {
						price = $this.data( 'currency' ) + '' + price;
					} else {
						price = price + '' + $this.data( 'currency' );
					}

				}

				$this.text( price )

			} );
		},
		validateDay = function( t ) {
			let formated = moment( t ).format( 'YYYY-MM-DD' ),
				valid    = true,
				_class   = '',
				_tooltip = '';

			if ( excludedDates.length && 0 <= excludedDates.indexOf( formated ) ) {
				valid    = false;
				_tooltip = labels.booked;
			}

			return [ valid, _class, _tooltip ];
		},
		calculatedFieldValue = function( value, $field ) {
			if ( 'checkin-checkout' === $field.data( 'field' ) ) {
				return culcBookedDates( value, $field.data( 'format' ) );
			} else {
				return value;
			}
		},
		parseBookingMacros = function( formula, $scope ){
			if ( -1 !== formula.search( new RegExp( 'ADVANCED_PRICE' ) ) ) {
				let regexp = /%ADVANCED_PRICE::([a-zA-Z0-9-_]+)%/g,
					dateField;

				formula = formula.replace( regexp, function ( match1, match2 ) {
					dateField = $scope.closest( 'form' ).find( '[name="' + match2 + '"], [name="' + match2 + '[]"]' );

					return getApartmentPrice( dateField );
				} );
			}

			return formula;
		},
		getApartmentPrice = function( field ){
			let period = stringToTimestamp( field[0].value, separator, field.data('format') );

			if( ! period ){
				return 0;
			}

			let periodRange = createRange( period.start, period.end ),
				daysCount   = ( window.JetEngineForms || window.JetFormBuilder ).getFieldValue( field ),
				price = 0,
				priceObject;

			for ( let day of periodRange ) {
				priceObject = bacePrice;

				if ( JSON.stringify( seasonalPrice ) !== JSON.stringify( {} ) ) {
					for( let key in seasonalPrice ) {
						let start = parseInt( seasonalPrice[ key ].start ),
							end   = parseInt( seasonalPrice[ key ].end );

						if( day >= start && day <= end ){
							priceObject = seasonalPrice[ key ];
						}
					}
				}

				price += getOneDayPrice( day, daysCount, priceObject );
			}

			return price;
		},
		getOneDayPrice = function( day, daysCount, priceObject ){
			let price = priceObject.price,
				weekDay = moment.unix( day ).utc().day(),
				weekendPrice = priceObject.weekend_price[ weekDay ];

			if ( ! weekendPrice && priceObject.price_rates[0] ) {
				for ( let rate of priceObject.price_rates ) {
					if ( daysCount >= Number( rate.duration ) ) {
						price = rate.value;
					}
				};
			}

			price = weekendPrice ? weekendPrice : price ;

			return Number( price );
		},
		createRange = function ( start, end, step = 86400 ) {
			let range   = [ start ],
				newItem = start;

			end = ! perNights ? end : end - step ;

			while ( newItem < end ) {
				range.push( newItem += step );
			}

			return range;
		},
		stringToTimestamp = function ( string, separator, format = "YYYY-MM-DD" ) {

			if( string === separator ){
				return false;
			}

			let output    = {},
				startDate = string.slice( 0, string.indexOf( separator ) ),
				endDate   = string.slice( string.indexOf( separator ) + separator.length, string.length );

			format = `${format} hh:mm:ss Z`;

			output.start =  moment( `${startDate} 00:00:00 +0000`, format ).unix();
			output.end = moment( `${endDate} 00:00:00 +0000`, format ).unix();

			return output;
		},
		culcBookedDates = function ( value, dateFormat = "YYYY-MM-DD" ) {
			if ( oneDayBookings ) {
				return 1;
			}

			if ( 1 < value.length ) {
				value = value.split( ' - ' );

				if( ! value[0] ){
					return 0;
				}

				if ( fieldFormat ) {
					dateFormat = fieldFormat;
				}

				let startDate = moment( value[0], dateFormat ),
					endDate   = moment( value[1], dateFormat );

				value = endDate.diff( startDate, 'days' );
				value = Number( value );

				if ( ! perNights ) {
					value++;
				}
			}

			return value;
		},
		formSuccess = function ( response, data, $form  ) {
			if( data.new_date ){
				let new_date = data.new_date.replace( /\//g, '-' );

				excludedDates.push( new_date );
			}

			let separateField = jQuery( '.jet-abaf-separate-fields', $form ),
				singleField   = jQuery( '.jet-booking-calendar__input', $form  );

			if( separateField[0] ){
				separateField.data('dateRangePicker').clear();
			}else if( singleField[0] ){
				singleField.data( 'dateRangePicker' ).clear();
			}
		},
		initializeCheckInOut = function ( event, $scope ) {

			if ( ! $scope ) {
				alert( 'Please update JetEngine to version 2.4.0 or higher' );
			}

			const { namespace } = event.data;

			if ( initialized[ namespace ] || ! jQuery( '.field-type-check_in_out, .field-type-check-in-out', $scope )[0] ) {
				return;
			}

			let config = {
					separator: separator,
					autoClose: true,
					startDate: new Date(),
					selectForward: true,
					beforeShowDay: validateDay,
					excludedDates: excludedDates,
					perNights: perNights,
					startOfWeek: startOfWeek,
					minDays: perNights ? 1 : 0 ,
				},
				fieldType = jQuery( '.jet-abaf-separate-fields', $scope )[0] ? 'separate' : 'single' ;

			if ( customLabels ) {
				jQuery.dateRangePickerLanguages['custom'] = labels;
				config.language = 'custom';
			}

			if ( fieldFormat ) {
				config.format = fieldFormat;
			}

			if ( weeklyBookings ) {
				config.batchMode     = 'week';
				config.showShortcuts = false;

				if ( weekOffset ) {
					config.weekOffset = Number( weekOffset );
				}

			} else if ( oneDayBookings ) {
				config.singleDate = true;
			}

			if ( 'single' === fieldType ) {
				let $field = jQuery( '#jet_abaf_field', $scope );

				config.container = '.jet-abaf-field';

				config.setValue = function( s, s1, s2 ) {
					$field.val( s ).trigger( 'change.' + namespace );

					if ( jQuery( '.jet-booking-calendar__input' ).length ) {
						jQuery( '.jet-booking-calendar__input' ).data( 'dateRangePicker' ).clear();
					}

					setDynamicPrice( jQuery( 'input[data-field="checkin-checkout"]', $scope ) );

				};
				$field.dateRangePicker( config );

			} else {

				let $checkIn  = jQuery( '#jet_abaf_field_1', $scope ),
					$checkOut = jQuery( '#jet_abaf_field_2', $scope ),
					$result   = jQuery( '#jet_abaf_field_range', $scope );

				config.container = '.jet-abaf-separate-fields';

				config.getValue = function() {
					if ( $checkIn.val() && $checkOut.val() )
						return $checkIn.val() + ' - ' + $checkOut.val();
					else
						return '';
				};

				config.setValue = function( s, s1, s2 ) {

					if ( s === s1 ) {
						s2 = s1;
					}

					$checkIn.val( s1 );
					$checkOut.val( s2 );
					$result.val( s ).trigger( 'change.' + namespace );

					if ( jQuery( '.jet-booking-calendar__input' )[0] ) {
						jQuery( '.jet-booking-calendar__input' ).data( 'dateRangePicker' ).clear();
					}

					setDynamicPrice( jQuery( config.container + ' input[data-field="checkin-checkout"]', $scope ) );

				};

				jQuery( config.container, $scope ).dateRangePicker( config );

			}

			if ( ! initialized[ namespace ] ) {
				if( namespace === 'JetEngine' ){
					JetEngine.filters.addFilter( 'forms/calculated-field-value', calculatedFieldValue );
					JetEngine.filters.addFilter( 'forms/calculated-formula-before-value', parseBookingMacros );
				}else{
					JetFormBuilderMain.filters.addFilter( 'forms/calculated-field-value', calculatedFieldValue );
					JetFormBuilderMain.filters.addFilter( 'forms/calculated-formula-before-value', parseBookingMacros );
				}
			}

			initialized[ namespace ] = true;
		};

	jQuery( document )
		.on( 'jet-engine/booking-form/init', { namespace: 'JetEngine' }, initializeCheckInOut )
		.on( 'jet-form-builder/init', { namespace: 'JetFormBuilderMain' }, initializeCheckInOut )
		.on( 'jet-engine/form/ajax/on-success', formSuccess );

	setDynamicPrice();

	jQuery( window ).on( 'elementor/frontend/init', function() {

		window.elementorFrontend.hooks.addAction( 'frontend/element_ready/jet-booking-calendar.default', function( $scope ) {

			var $container = $scope.find( '.jet-booking-calendar__container' ),
				scrollToForm = $container.data( 'scroll-to-form' ),
				config = {
					separator: separator,
					autoClose: true,
					startDate: new Date(),
					selectForward: true,
					beforeShowDay: validateDay,
					excludedDates: excludedDates,
					perNights: perNights,
					showTopbar: false,
					inline: true,
					container: '#' + $container.attr( 'id' ),
					alwaysOpen: true,
					startOfWeek: startOfWeek,
					minDays: perNights ? 1 : 0 ,
				};

			if ( customLabels ) {
				jQuery.dateRangePickerLanguages['custom'] = labels;
				config.language = 'custom';
			}

			if ( weeklyBookings ) {
				config.batchMode     = 'week';
				config.showShortcuts = false;

				if ( weekOffset ) {
					config.weekOffset = Number( weekOffset );
				}

			} else if ( oneDayBookings ) {
				config.singleDate = true;
			}

			config.setValue = function( s, s1, s2 ) {

				if ( ! s )  {
					return;
				}

				var $formField = jQuery( '.field-type-check_in_out, .field-type-check-in-out' );

				if ( s === s1 ) {
					s2 = s1;
				}

				if ( $formField.find( '.jet-abaf-separate-fields' ).length ) {

					var $field_1 = $formField.find( '#jet_abaf_field_1' ),
						$field_2 = $formField.find( '#jet_abaf_field_2' ),
						$result  = $formField.find( '#jet_abaf_field_range' ),
						format   = $result.data( 'format' );

					if ( format ) {
						s1 = moment( s1 ).format( format );
						s2 = moment( s2 ).format( format );
						s  = s1 + config.separator + s2;
					}

					$field_1.val( s1 );
					$field_2.val( s2 );
					if ( $result.hasClass( 'jet-form__field' ) ) {
						$result.val( s ).trigger( 'change.JetEngine' );
					} else {
						$result.val( s ).trigger( 'change.JetFormBuilderMain' );
					}

					if ( scrollToForm ) {
						jQuery( 'html, body' ).animate({
							scrollTop: $formField.closest( 'form' ).offset().top
						}, 500 );
					}

				}
				else if ( $formField.find( '.jet-abaf-field' ).length ) {

					var $field  = $formField.find( '#jet_abaf_field' ),
						format  = $field.data( 'format' );

					if ( format ) {
						s1 = moment( s1 ).format( format );
						s2 = moment( s2 ).format( format );
						s  = s1 + config.separator + s2;
					}


					if ( $field.hasClass( 'jet-form__field' ) ) {
						$field.val( s ).trigger( 'change.JetEngine' );
					} else {
						$field.val( s ).trigger( 'change.JetFormBuilderMain' );
					}

					if ( scrollToForm ) {
						jQuery( 'html, body' ).animate({
							scrollTop: $formField.closest( 'form' ).offset().top
						}, 500 );
					}

				}

				setDynamicPrice( jQuery( 'input[data-field="checkin-checkout"]', $field ) );

			};

			$scope.find( '.jet-booking-calendar__input' ).dateRangePicker( config );

		} );
	} );

}() );

package com.roomexa.common.exception.custom;

public class HotelNotFoundException extends RuntimeException{

    public HotelNotFoundException(String message){
        super(message);
    }
}

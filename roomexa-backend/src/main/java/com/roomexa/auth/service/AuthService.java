package com.roomexa.auth.service;

import com.roomexa.auth.dto.request.LoginRequest;
import com.roomexa.auth.dto.request.RegisterRequest;
import com.roomexa.auth.dto.response.AuthResponse;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}

package com.roomexa.auth.service.impl;

import com.roomexa.auth.dto.request.LoginRequest;
import com.roomexa.auth.dto.request.RegisterRequest;
import com.roomexa.auth.dto.response.AuthResponse;
import com.roomexa.auth.service.AuthService;
import com.roomexa.common.constants.AuthMessages;
import com.roomexa.common.exception.custom.EmailAlreadyExistsException;
import com.roomexa.common.exception.custom.RoleNotFoundException;
import com.roomexa.common.exception.custom.UserNotFoundException;
import com.roomexa.role.entity.Role;
import com.roomexa.role.repository.RoleRepository;
import com.roomexa.security.jwt.JwtService;
import com.roomexa.user.entity.User;
import com.roomexa.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.AuthenticationCredentialsNotFoundException;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Override
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException(
                    AuthMessages.EMAIL_ALREADY_EXISTS
            );
        }

        Role role = roleRepository.findByName("USER")
                .orElseThrow(() ->
                        new RoleNotFoundException(
                                AuthMessages.USER_ROLE_NOT_FOUND
                        )
                );

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .enabled(true)
                .role(role)
                .build();

        userRepository.save(user);

        String token = jwtService.generateToken(user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .message(AuthMessages.REGISTRATION_SUCCESS)
                .role(role.getName())
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()
                        )
                );

        if (!authentication.isAuthenticated()) {
            throw new AuthenticationCredentialsNotFoundException(
                    "Invalid email or password."
            );
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new UserNotFoundException("User not found."));

        String token = jwtService.generateToken(user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .message(AuthMessages.LOGIN_SUCCESS)
                .role(user.getRole().getName())
                .build();
    }
}
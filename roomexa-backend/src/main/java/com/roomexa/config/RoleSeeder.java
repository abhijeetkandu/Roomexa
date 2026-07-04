package com.roomexa.config;

import com.roomexa.role.entity.Role;
import com.roomexa.role.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class RoleSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) {

        if (roleRepository.findByName("ADMIN").isEmpty()) {

            roleRepository.save(
                    Role.builder()
                            .name("ADMIN")
                            .description("System Administrator")
                            .build()
            );
        }

        if (roleRepository.findByName("USER").isEmpty()) {

            roleRepository.save(
                    Role.builder()
                            .name("USER")
                            .description("Application User")
                            .build()
            );
        }
    }
}
package com.example.project.controller;

import com.example.project.entity.User;
import com.example.project.util.JwtUtil;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.doThrow;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerIntegrationTest {

    @Autowired
    private MockMvc mvc;

    @MockBean
    private AuthenticationManager authenticationManager;

    @MockBean
    private JwtUtil jwtUtil;

    @Test
    void loginSuccess_returnsToken() throws Exception {
        // Arrange: make authentication succeed
        Authentication ok = new UsernamePasswordAuthenticationToken("john", null);
        doReturn(ok).when(authenticationManager).authenticate(any(UsernamePasswordAuthenticationToken.class));
        doReturn("dummy-token").when(jwtUtil).generateToken("john");

        String body = "{\"username\":\"john\",\"password\":\"secret\"}";

        // Act & Assert
        mvc.perform(post("/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(content().string("dummy-token"));
    }

    @Test
    void loginInvalidCredentials_forbidden() throws Exception {
        // Arrange: authentication manager throws an exception
        doThrow(new RuntimeException("bad creds")).when(authenticationManager).authenticate(any());

        String body = "{\"username\":\"bad\",\"password\":\"nope\"}";

        mvc.perform(post("/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isForbidden());
    }
}

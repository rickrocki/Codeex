package com.facebook.react.bridge;

public interface Promise {
    void resolve(Object value);
    void reject(String code, Throwable error);
    void reject(String code, String message, Throwable error);
}

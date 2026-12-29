package com.facebook.react.bridge;

public interface ReadableMap {
    boolean hasKey(String key);
    String getString(String key);
    ReadableArray getArray(String key);
    ReadableMap getMap(String key);
    ReadableMapKeySetIterator keySetIterator();
}

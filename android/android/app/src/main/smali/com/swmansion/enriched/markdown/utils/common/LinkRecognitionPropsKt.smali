.class public final Lcom/swmansion/enriched/markdown/utils/common/LinkRecognitionPropsKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final parseLinkRecognition(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;
    .locals 3

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->Companion:Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition$Companion;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition$Companion;->getNONE()Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 11
    .line 12
    const-string v1, "text"

    .line 13
    .line 14
    invoke-static {p0, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-static {v1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognitionPropsKt;->parseLinkRegexConfig(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    const-string v2, "inlineCode"

    .line 23
    .line 24
    invoke-static {p0, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognitionPropsKt;->parseLinkRegexConfig(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-direct {v0, v1, p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;-><init>(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

    .line 33
    .line 34
    .line 35
    return-object v0
.end method

.method public static final parseLinkRegexConfig(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 9

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return-object p0

    .line 5
    :cond_0
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 6
    .line 7
    const-string v1, "pattern"

    .line 8
    .line 9
    invoke-interface {p0, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    const-string v3, ""

    .line 14
    .line 15
    if-eqz v2, :cond_1

    .line 16
    .line 17
    invoke-interface {p0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    :cond_1
    move-object v1, v3

    .line 24
    :cond_2
    const-string v2, "caseInsensitive"

    .line 25
    .line 26
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    const/4 v4, 0x0

    .line 31
    const/4 v5, 0x1

    .line 32
    if-eqz v3, :cond_3

    .line 33
    .line 34
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    if-eqz v2, :cond_3

    .line 39
    .line 40
    move v2, v5

    .line 41
    goto :goto_0

    .line 42
    :cond_3
    move v2, v4

    .line 43
    :goto_0
    const-string v3, "dotAll"

    .line 44
    .line 45
    invoke-interface {p0, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 46
    .line 47
    .line 48
    move-result v6

    .line 49
    if-eqz v6, :cond_4

    .line 50
    .line 51
    invoke-interface {p0, v3}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 52
    .line 53
    .line 54
    move-result v3

    .line 55
    if-eqz v3, :cond_4

    .line 56
    .line 57
    move v3, v5

    .line 58
    goto :goto_1

    .line 59
    :cond_4
    move v3, v4

    .line 60
    :goto_1
    const-string v6, "isDisabled"

    .line 61
    .line 62
    invoke-interface {p0, v6}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 63
    .line 64
    .line 65
    move-result v7

    .line 66
    if-eqz v7, :cond_5

    .line 67
    .line 68
    invoke-interface {p0, v6}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 69
    .line 70
    .line 71
    move-result v6

    .line 72
    if-nez v6, :cond_5

    .line 73
    .line 74
    move v6, v4

    .line 75
    goto :goto_2

    .line 76
    :cond_5
    move v6, v4

    .line 77
    move v4, v5

    .line 78
    :goto_2
    const-string v7, "isDefault"

    .line 79
    .line 80
    invoke-interface {p0, v7}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 81
    .line 82
    .line 83
    move-result v8

    .line 84
    if-eqz v8, :cond_6

    .line 85
    .line 86
    invoke-interface {p0, v7}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    if-nez p0, :cond_7

    .line 91
    .line 92
    :cond_6
    move v5, v6

    .line 93
    :cond_7
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;-><init>(Ljava/lang/String;ZZZZ)V

    .line 94
    .line 95
    .line 96
    return-object v0
.end method

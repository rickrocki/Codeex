.class final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "FormField"
.end annotation


# instance fields
.field private data:Ljava/lang/String;

.field private filename:Ljava/lang/String;

.field private kind:Ljava/lang/String;

.field private mime:Ljava/lang/String;

.field private name:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-string v0, "name"

    .line 8
    .line 9
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->name:Ljava/lang/String;

    .line 20
    .line 21
    :cond_0
    const-string v0, "filename"

    .line 22
    .line 23
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    if-eqz v1, :cond_1

    .line 28
    .line 29
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->filename:Ljava/lang/String;

    .line 34
    .line 35
    :cond_1
    const-string v0, "type"

    .line 36
    .line 37
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    goto :goto_0

    .line 48
    :cond_2
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->filename:Ljava/lang/String;

    .line 49
    .line 50
    if-nez v0, :cond_3

    .line 51
    .line 52
    const-string v0, "text/plain"

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_3
    const-string v0, "application/octet-stream"

    .line 56
    .line 57
    :goto_0
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->mime:Ljava/lang/String;

    .line 58
    .line 59
    const-string v0, "data"

    .line 60
    .line 61
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eqz v1, :cond_4

    .line 66
    .line 67
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->data:Ljava/lang/String;

    .line 72
    .line 73
    :cond_4
    const-string v0, "kind"

    .line 74
    .line 75
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 76
    .line 77
    .line 78
    move-result v1

    .line 79
    if-eqz v1, :cond_5

    .line 80
    .line 81
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    goto :goto_1

    .line 86
    :cond_5
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->filename:Ljava/lang/String;

    .line 87
    .line 88
    if-nez p1, :cond_6

    .line 89
    .line 90
    const-string p1, "text"

    .line 91
    .line 92
    goto :goto_1

    .line 93
    :cond_6
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->data:Ljava/lang/String;

    .line 94
    .line 95
    const/4 v0, 0x0

    .line 96
    const/4 v1, 0x1

    .line 97
    if-eqz p1, :cond_7

    .line 98
    .line 99
    const-string v2, "ReactNativeBlobUtil-file://"

    .line 100
    .line 101
    invoke-static {p1, v2, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 102
    .line 103
    .line 104
    move-result p1

    .line 105
    if-eq p1, v1, :cond_8

    .line 106
    .line 107
    :cond_7
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->data:Ljava/lang/String;

    .line 108
    .line 109
    if-eqz p1, :cond_9

    .line 110
    .line 111
    const-string v2, "ReactNativeBlobUtil-content://"

    .line 112
    .line 113
    invoke-static {p1, v2, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 114
    .line 115
    .line 116
    move-result p1

    .line 117
    if-ne p1, v1, :cond_9

    .line 118
    .line 119
    :cond_8
    const-string p1, "file"

    .line 120
    .line 121
    goto :goto_1

    .line 122
    :cond_9
    const-string p1, "base64"

    .line 123
    .line 124
    :goto_1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->kind:Ljava/lang/String;

    .line 125
    .line 126
    return-void
.end method


# virtual methods
.method public final getData()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->data:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFilename()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->filename:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getKind()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->kind:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMime()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->mime:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setData(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->data:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setFilename(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->filename:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setKind(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->kind:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setMime(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->mime:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setName(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

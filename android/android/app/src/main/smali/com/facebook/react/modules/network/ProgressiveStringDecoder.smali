.class public final Lcom/facebook/react/modules/network/ProgressiveStringDecoder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/modules/network/ProgressiveStringDecoder$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/modules/network/ProgressiveStringDecoder$Companion;

.field private static final EMPTY_STRING:Ljava/lang/String; = ""


# instance fields
.field private final decoder:Ljava/nio/charset/CharsetDecoder;

.field private remainder:[B


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/modules/network/ProgressiveStringDecoder$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/modules/network/ProgressiveStringDecoder$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/modules/network/ProgressiveStringDecoder;->Companion:Lcom/facebook/react/modules/network/ProgressiveStringDecoder$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/nio/charset/Charset;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/nio/charset/Charset;->newDecoder()Ljava/nio/charset/CharsetDecoder;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/facebook/react/modules/network/ProgressiveStringDecoder;->decoder:Ljava/nio/charset/CharsetDecoder;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final decodeNext([BI)Ljava/lang/String;
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/modules/network/ProgressiveStringDecoder;->remainder:[B

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    array-length v2, v0

    .line 10
    add-int/2addr v2, p2

    .line 11
    new-array v2, v2, [B

    .line 12
    .line 13
    array-length v3, v0

    .line 14
    invoke-static {v0, v1, v2, v1, v3}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 15
    .line 16
    .line 17
    array-length v3, v0

    .line 18
    invoke-static {p1, v1, v2, v3, p2}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 19
    .line 20
    .line 21
    array-length p1, v0

    .line 22
    add-int/2addr p2, p1

    .line 23
    move-object p1, v2

    .line 24
    :cond_0
    invoke-static {p1, v1, p2}, Ljava/nio/ByteBuffer;->wrap([BII)Ljava/nio/ByteBuffer;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    const/4 v2, 0x0

    .line 29
    move v3, v1

    .line 30
    move v4, v3

    .line 31
    move-object v5, v2

    .line 32
    :goto_0
    if-nez v3, :cond_1

    .line 33
    .line 34
    const/4 v6, 0x4

    .line 35
    if-ge v4, v6, :cond_2

    .line 36
    .line 37
    :try_start_0
    iget-object v6, p0, Lcom/facebook/react/modules/network/ProgressiveStringDecoder;->decoder:Ljava/nio/charset/CharsetDecoder;

    .line 38
    .line 39
    invoke-virtual {v6, v0}, Ljava/nio/charset/CharsetDecoder;->decode(Ljava/nio/ByteBuffer;)Ljava/nio/CharBuffer;

    .line 40
    .line 41
    .line 42
    move-result-object v5
    :try_end_0
    .catch Ljava/nio/charset/CharacterCodingException; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    const/4 v3, 0x1

    .line 44
    goto :goto_0

    .line 45
    :catch_0
    add-int/lit8 v4, v4, 0x1

    .line 46
    .line 47
    sub-int v0, p2, v4

    .line 48
    .line 49
    invoke-static {p1, v1, v0}, Ljava/nio/ByteBuffer;->wrap([BII)Ljava/nio/ByteBuffer;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    goto :goto_0

    .line 54
    :cond_1
    if-lez v4, :cond_2

    .line 55
    .line 56
    new-array v2, v4, [B

    .line 57
    .line 58
    sub-int/2addr p2, v4

    .line 59
    invoke-static {p1, p2, v2, v1, v4}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 60
    .line 61
    .line 62
    :cond_2
    iput-object v2, p0, Lcom/facebook/react/modules/network/ProgressiveStringDecoder;->remainder:[B

    .line 63
    .line 64
    const-string p0, ""

    .line 65
    .line 66
    if-nez v3, :cond_3

    .line 67
    .line 68
    const-string p1, "ReactNative"

    .line 69
    .line 70
    const-string p2, "failed to decode string from byte array"

    .line 71
    .line 72
    invoke-static {p1, p2}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    return-object p0

    .line 76
    :cond_3
    if-eqz v5, :cond_4

    .line 77
    .line 78
    invoke-virtual {v5}, Ljava/nio/CharBuffer;->array()[C

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v5}, Ljava/nio/CharBuffer;->length()I

    .line 86
    .line 87
    .line 88
    move-result p1

    .line 89
    new-instance p2, Ljava/lang/String;

    .line 90
    .line 91
    invoke-direct {p2, p0, v1, p1}, Ljava/lang/String;-><init>([CII)V

    .line 92
    .line 93
    .line 94
    move-object p0, p2

    .line 95
    :cond_4
    return-object p0
.end method

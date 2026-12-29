.class public final Lio/ratex/RaTeXEngine;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lio/ratex/RaTeXEngine;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lio/ratex/RaTeXEngine;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/RaTeXEngine;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/RaTeXEngine;->INSTANCE:Lio/ratex/RaTeXEngine;

    .line 7
    .line 8
    const-string v0, "ratex_ffi"

    .line 9
    .line 10
    invoke-static {v0}, Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final native nativeGetLastError()Ljava/lang/String;
.end method

.method private static final native nativeParseAndLayout(Ljava/lang/String;Z[F)Ljava/lang/String;
.end method

.method public static synthetic parse$default(Lio/ratex/RaTeXEngine;Ljava/lang/String;ZILq60;ILjava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x2

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x1

    .line 6
    :cond_0
    and-int/lit8 p5, p5, 0x4

    .line 7
    .line 8
    if-eqz p5, :cond_1

    .line 9
    .line 10
    const/high16 p3, -0x1000000

    .line 11
    .line 12
    :cond_1
    invoke-virtual {p0, p1, p2, p3, p4}, Lio/ratex/RaTeXEngine;->parse(Ljava/lang/String;ZILq60;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public static synthetic parseBlocking$default(Lio/ratex/RaTeXEngine;Ljava/lang/String;ZIILjava/lang/Object;)Lio/ratex/DisplayList;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x2

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x1

    .line 6
    :cond_0
    and-int/lit8 p4, p4, 0x4

    .line 7
    .line 8
    if-eqz p4, :cond_1

    .line 9
    .line 10
    const/high16 p3, -0x1000000

    .line 11
    .line 12
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lio/ratex/RaTeXEngine;->parseBlocking(Ljava/lang/String;ZI)Lio/ratex/DisplayList;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method private final rgbaFloatArray(I)[F
    .locals 4

    .line 1
    ushr-int/lit8 p0, p1, 0x10

    .line 2
    .line 3
    and-int/lit16 p0, p0, 0xff

    .line 4
    .line 5
    int-to-float p0, p0

    .line 6
    const/high16 v0, 0x437f0000    # 255.0f

    .line 7
    .line 8
    div-float/2addr p0, v0

    .line 9
    ushr-int/lit8 v1, p1, 0x8

    .line 10
    .line 11
    and-int/lit16 v1, v1, 0xff

    .line 12
    .line 13
    int-to-float v1, v1

    .line 14
    div-float/2addr v1, v0

    .line 15
    and-int/lit16 v2, p1, 0xff

    .line 16
    .line 17
    int-to-float v2, v2

    .line 18
    div-float/2addr v2, v0

    .line 19
    ushr-int/lit8 p1, p1, 0x18

    .line 20
    .line 21
    and-int/lit16 p1, p1, 0xff

    .line 22
    .line 23
    int-to-float p1, p1

    .line 24
    div-float/2addr p1, v0

    .line 25
    const/4 v0, 0x4

    .line 26
    new-array v0, v0, [F

    .line 27
    .line 28
    const/4 v3, 0x0

    .line 29
    aput p0, v0, v3

    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    aput v1, v0, p0

    .line 33
    .line 34
    const/4 p0, 0x2

    .line 35
    aput v2, v0, p0

    .line 36
    .line 37
    const/4 p0, 0x3

    .line 38
    aput p1, v0, p0

    .line 39
    .line 40
    return-object v0
.end method


# virtual methods
.method public final parse(Ljava/lang/String;ZILq60;)Ljava/lang/Object;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "ZI",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    sget-object p0, Lhg0;->a:Lec0;

    .line 2
    .line 3
    new-instance v0, Lio/ratex/RaTeXEngine$parse$2;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-direct {v0, p1, p2, p3, v1}, Lio/ratex/RaTeXEngine$parse$2;-><init>(Ljava/lang/String;ZILq60;)V

    .line 7
    .line 8
    .line 9
    invoke-static {p0, v0, p4}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final parseBlocking(Ljava/lang/String;ZI)Lio/ratex/DisplayList;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p3}, Lio/ratex/RaTeXEngine;->rgbaFloatArray(I)[F

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-static {p1, p2, p0}, Lio/ratex/RaTeXEngine;->nativeParseAndLayout(Ljava/lang/String;Z[F)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    if-nez p0, :cond_1

    .line 13
    .line 14
    new-instance p0, Lio/ratex/RaTeXException;

    .line 15
    .line 16
    invoke-static {}, Lio/ratex/RaTeXEngine;->nativeGetLastError()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    if-nez p1, :cond_0

    .line 21
    .line 22
    const-string p1, "unknown error"

    .line 23
    .line 24
    :cond_0
    invoke-direct {p0, p1}, Lio/ratex/RaTeXException;-><init>(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    throw p0

    .line 28
    :cond_1
    :try_start_0
    invoke-static {}, Lio/ratex/DisplayListKt;->getRatexJson()Lrh1;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    sget-object p2, Lio/ratex/DisplayList;->Companion:Lio/ratex/DisplayList$Companion;

    .line 33
    .line 34
    invoke-virtual {p2}, Lio/ratex/DisplayList$Companion;->serializer()Lrj1;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    invoke-virtual {p1, p2, p0}, Lrh1;->a(Lrj1;Ljava/lang/String;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    check-cast p0, Lio/ratex/DisplayList;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    .line 44
    return-object p0

    .line 45
    :catch_0
    move-exception p0

    .line 46
    new-instance p1, Lio/ratex/RaTeXException;

    .line 47
    .line 48
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    const-string p2, "JSON decode failed: "

    .line 53
    .line 54
    invoke-static {p2, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-direct {p1, p0}, Lio/ratex/RaTeXException;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    throw p1
.end method

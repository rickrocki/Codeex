.class public final Lcom/swmansion/worklets/networking/Utf8Validator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/worklets/networking/Utf8Validator$Companion;
    }
.end annotation


# static fields
.field public static final CONTINUATION_LOWER:I = 0x80
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CONTINUATION_UPPER:I = 0xbf
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final Companion:Lcom/swmansion/worklets/networking/Utf8Validator$Companion;


# instance fields
.field private lower:I

.field private remaining:I

.field private upper:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/worklets/networking/Utf8Validator$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/worklets/networking/Utf8Validator$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/worklets/networking/Utf8Validator;->Companion:Lcom/swmansion/worklets/networking/Utf8Validator$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/16 v0, 0x80

    .line 5
    .line 6
    iput v0, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->lower:I

    .line 7
    .line 8
    const/16 v0, 0xbf

    .line 9
    .line 10
    iput v0, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->upper:I

    .line 11
    .line 12
    return-void
.end method

.method private final feedByte(I)Z
    .locals 8

    .line 1
    iget v0, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->remaining:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/16 v2, 0xbf

    .line 5
    .line 6
    const/4 v3, 0x1

    .line 7
    const/16 v4, 0x80

    .line 8
    .line 9
    if-lez v0, :cond_1

    .line 10
    .line 11
    iget v5, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->lower:I

    .line 12
    .line 13
    if-lt p1, v5, :cond_0

    .line 14
    .line 15
    iget v5, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->upper:I

    .line 16
    .line 17
    if-gt p1, v5, :cond_0

    .line 18
    .line 19
    add-int/lit8 v0, v0, -0x1

    .line 20
    .line 21
    iput v0, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->remaining:I

    .line 22
    .line 23
    iput v4, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->lower:I

    .line 24
    .line 25
    iput v2, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->upper:I

    .line 26
    .line 27
    return v3

    .line 28
    :cond_0
    return v1

    .line 29
    :cond_1
    if-ge p1, v4, :cond_2

    .line 30
    .line 31
    return v3

    .line 32
    :cond_2
    const/16 v0, 0xc2

    .line 33
    .line 34
    const/16 v5, 0xe0

    .line 35
    .line 36
    if-gt v0, p1, :cond_3

    .line 37
    .line 38
    if-ge p1, v5, :cond_3

    .line 39
    .line 40
    iput v3, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->remaining:I

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_3
    const/4 v0, 0x2

    .line 44
    if-ne p1, v5, :cond_4

    .line 45
    .line 46
    const/16 p1, 0xa0

    .line 47
    .line 48
    invoke-direct {p0, v0, p1, v2}, Lcom/swmansion/worklets/networking/Utf8Validator;->start(III)V

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_4
    const/16 v5, 0xe1

    .line 53
    .line 54
    const/16 v6, 0xed

    .line 55
    .line 56
    if-gt v5, p1, :cond_5

    .line 57
    .line 58
    if-lt p1, v6, :cond_6

    .line 59
    .line 60
    :cond_5
    const/16 v5, 0xee

    .line 61
    .line 62
    const/16 v7, 0xf0

    .line 63
    .line 64
    if-gt v5, p1, :cond_7

    .line 65
    .line 66
    if-ge p1, v7, :cond_7

    .line 67
    .line 68
    :cond_6
    iput v0, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->remaining:I

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_7
    if-ne p1, v6, :cond_8

    .line 72
    .line 73
    const/16 p1, 0x9f

    .line 74
    .line 75
    invoke-direct {p0, v0, v4, p1}, Lcom/swmansion/worklets/networking/Utf8Validator;->start(III)V

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_8
    const/4 v0, 0x3

    .line 80
    if-ne p1, v7, :cond_9

    .line 81
    .line 82
    const/16 p1, 0x90

    .line 83
    .line 84
    invoke-direct {p0, v0, p1, v2}, Lcom/swmansion/worklets/networking/Utf8Validator;->start(III)V

    .line 85
    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_9
    const/16 v2, 0xf1

    .line 89
    .line 90
    const/16 v5, 0xf4

    .line 91
    .line 92
    if-gt v2, p1, :cond_a

    .line 93
    .line 94
    if-ge p1, v5, :cond_a

    .line 95
    .line 96
    iput v0, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->remaining:I

    .line 97
    .line 98
    goto :goto_0

    .line 99
    :cond_a
    if-ne p1, v5, :cond_b

    .line 100
    .line 101
    const/16 p1, 0x8f

    .line 102
    .line 103
    invoke-direct {p0, v0, v4, p1}, Lcom/swmansion/worklets/networking/Utf8Validator;->start(III)V

    .line 104
    .line 105
    .line 106
    :goto_0
    return v3

    .line 107
    :cond_b
    return v1
.end method

.method private final start(III)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->remaining:I

    .line 2
    .line 3
    iput p2, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->lower:I

    .line 4
    .line 5
    iput p3, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->upper:I

    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final feed([BII)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    add-int/2addr p3, p2

    .line 5
    :goto_0
    if-ge p2, p3, :cond_1

    .line 6
    .line 7
    aget-byte v0, p1, p2

    .line 8
    .line 9
    and-int/lit16 v0, v0, 0xff

    .line 10
    .line 11
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/Utf8Validator;->feedByte(I)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return p0

    .line 19
    :cond_0
    add-int/lit8 p2, p2, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_1
    const/4 p0, 0x1

    .line 23
    return p0
.end method

.method public final isComplete()Z
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/worklets/networking/Utf8Validator;->remaining:I

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method

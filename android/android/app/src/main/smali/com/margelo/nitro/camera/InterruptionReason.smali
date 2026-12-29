.class public final enum Lcom/margelo/nitro/camera/InterruptionReason;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/margelo/nitro/camera/InterruptionReason;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/margelo/nitro/camera/InterruptionReason;

.field public static final enum AUDIO_DEVICE_IN_USE_BY_ANOTHER_CLIENT:Lcom/margelo/nitro/camera/InterruptionReason;

.field public static final Companion:Lyf1;

.field public static final enum SENSITIVE_CONTENT_MITIGATION_ACTIVATED:Lcom/margelo/nitro/camera/InterruptionReason;

.field public static final enum UNKNOWN:Lcom/margelo/nitro/camera/InterruptionReason;

.field public static final enum VIDEO_DEVICE_IN_USE_BY_ANOTHER_CLIENT:Lcom/margelo/nitro/camera/InterruptionReason;

.field public static final enum VIDEO_DEVICE_NOT_AVAILABLE_DUE_TO_SYSTEM_PRESSURE:Lcom/margelo/nitro/camera/InterruptionReason;

.field public static final enum VIDEO_DEVICE_NOT_AVAILABLE_IN_BACKGROUND:Lcom/margelo/nitro/camera/InterruptionReason;

.field public static final enum VIDEO_DEVICE_NOT_AVAILABLE_WITH_MULTIPLE_FOREGROUND_APPS:Lcom/margelo/nitro/camera/InterruptionReason;


# instance fields
.field private final value:I


# direct methods
.method private static final synthetic $values()[Lcom/margelo/nitro/camera/InterruptionReason;
    .locals 7

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->UNKNOWN:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 2
    .line 3
    sget-object v1, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_NOT_AVAILABLE_IN_BACKGROUND:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 4
    .line 5
    sget-object v2, Lcom/margelo/nitro/camera/InterruptionReason;->AUDIO_DEVICE_IN_USE_BY_ANOTHER_CLIENT:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 6
    .line 7
    sget-object v3, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_IN_USE_BY_ANOTHER_CLIENT:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 8
    .line 9
    sget-object v4, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_NOT_AVAILABLE_WITH_MULTIPLE_FOREGROUND_APPS:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 10
    .line 11
    sget-object v5, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_NOT_AVAILABLE_DUE_TO_SYSTEM_PRESSURE:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 12
    .line 13
    sget-object v6, Lcom/margelo/nitro/camera/InterruptionReason;->SENSITIVE_CONTENT_MITIGATION_ACTIVATED:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 14
    .line 15
    filled-new-array/range {v0 .. v6}, [Lcom/margelo/nitro/camera/InterruptionReason;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 2
    .line 3
    const-string v1, "UNKNOWN"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/InterruptionReason;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->UNKNOWN:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 10
    .line 11
    new-instance v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 12
    .line 13
    const-string v1, "VIDEO_DEVICE_NOT_AVAILABLE_IN_BACKGROUND"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/InterruptionReason;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_NOT_AVAILABLE_IN_BACKGROUND:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 20
    .line 21
    new-instance v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 22
    .line 23
    const-string v1, "AUDIO_DEVICE_IN_USE_BY_ANOTHER_CLIENT"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/InterruptionReason;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->AUDIO_DEVICE_IN_USE_BY_ANOTHER_CLIENT:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 30
    .line 31
    new-instance v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 32
    .line 33
    const-string v1, "VIDEO_DEVICE_IN_USE_BY_ANOTHER_CLIENT"

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/InterruptionReason;-><init>(Ljava/lang/String;II)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_IN_USE_BY_ANOTHER_CLIENT:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 40
    .line 41
    new-instance v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 42
    .line 43
    const-string v1, "VIDEO_DEVICE_NOT_AVAILABLE_WITH_MULTIPLE_FOREGROUND_APPS"

    .line 44
    .line 45
    const/4 v2, 0x4

    .line 46
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/InterruptionReason;-><init>(Ljava/lang/String;II)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_NOT_AVAILABLE_WITH_MULTIPLE_FOREGROUND_APPS:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 50
    .line 51
    new-instance v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 52
    .line 53
    const-string v1, "VIDEO_DEVICE_NOT_AVAILABLE_DUE_TO_SYSTEM_PRESSURE"

    .line 54
    .line 55
    const/4 v2, 0x5

    .line 56
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/InterruptionReason;-><init>(Ljava/lang/String;II)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->VIDEO_DEVICE_NOT_AVAILABLE_DUE_TO_SYSTEM_PRESSURE:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 60
    .line 61
    new-instance v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 62
    .line 63
    const-string v1, "SENSITIVE_CONTENT_MITIGATION_ACTIVATED"

    .line 64
    .line 65
    const/4 v2, 0x6

    .line 66
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/InterruptionReason;-><init>(Ljava/lang/String;II)V

    .line 67
    .line 68
    .line 69
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->SENSITIVE_CONTENT_MITIGATION_ACTIVATED:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 70
    .line 71
    invoke-static {}, Lcom/margelo/nitro/camera/InterruptionReason;->$values()[Lcom/margelo/nitro/camera/InterruptionReason;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->$VALUES:[Lcom/margelo/nitro/camera/InterruptionReason;

    .line 76
    .line 77
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 82
    .line 83
    new-instance v0, Lyf1;

    .line 84
    .line 85
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 86
    .line 87
    .line 88
    sput-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->Companion:Lyf1;

    .line 89
    .line 90
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;II)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput p3, p0, Lcom/margelo/nitro/camera/InterruptionReason;->value:I

    .line 5
    .line 6
    return-void
.end method

.method public static getEntries()Lkotlin/enums/EnumEntries;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/enums/EnumEntries;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/margelo/nitro/camera/InterruptionReason;
    .locals 1

    .line 1
    const-class v0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/margelo/nitro/camera/InterruptionReason;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/margelo/nitro/camera/InterruptionReason;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/InterruptionReason;->$VALUES:[Lcom/margelo/nitro/camera/InterruptionReason;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/margelo/nitro/camera/InterruptionReason;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getValue()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/margelo/nitro/camera/InterruptionReason;->value:I

    .line 2
    .line 3
    return p0
.end method

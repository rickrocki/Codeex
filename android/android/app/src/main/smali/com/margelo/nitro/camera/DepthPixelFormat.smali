.class public final enum Lcom/margelo/nitro/camera/DepthPixelFormat;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/margelo/nitro/camera/DepthPixelFormat;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/margelo/nitro/camera/DepthPixelFormat;

.field public static final Companion:Lee0;

.field public static final enum DEPTH_16_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

.field public static final enum DEPTH_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

.field public static final enum DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

.field public static final enum DISPARITY_16_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

.field public static final enum DISPARITY_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

.field public static final enum UNKNOWN:Lcom/margelo/nitro/camera/DepthPixelFormat;


# instance fields
.field private final value:I


# direct methods
.method private static final synthetic $values()[Lcom/margelo/nitro/camera/DepthPixelFormat;
    .locals 6

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->UNKNOWN:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 2
    .line 3
    sget-object v1, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_16_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 4
    .line 5
    sget-object v2, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 6
    .line 7
    sget-object v3, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 8
    .line 9
    sget-object v4, Lcom/margelo/nitro/camera/DepthPixelFormat;->DISPARITY_16_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 10
    .line 11
    sget-object v5, Lcom/margelo/nitro/camera/DepthPixelFormat;->DISPARITY_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 12
    .line 13
    filled-new-array/range {v0 .. v5}, [Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 2
    .line 3
    const-string v1, "UNKNOWN"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/DepthPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->UNKNOWN:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 10
    .line 11
    new-instance v0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 12
    .line 13
    const-string v1, "DEPTH_16_BIT"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/DepthPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_16_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 20
    .line 21
    new-instance v0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 22
    .line 23
    const-string v1, "DEPTH_32_BIT"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/DepthPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 30
    .line 31
    new-instance v0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 32
    .line 33
    const-string v1, "DEPTH_POINT_CLOUD_32_BIT"

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/DepthPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 40
    .line 41
    new-instance v0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 42
    .line 43
    const-string v1, "DISPARITY_16_BIT"

    .line 44
    .line 45
    const/4 v2, 0x4

    .line 46
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/DepthPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->DISPARITY_16_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 50
    .line 51
    new-instance v0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 52
    .line 53
    const-string v1, "DISPARITY_32_BIT"

    .line 54
    .line 55
    const/4 v2, 0x5

    .line 56
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/DepthPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->DISPARITY_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 60
    .line 61
    invoke-static {}, Lcom/margelo/nitro/camera/DepthPixelFormat;->$values()[Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->$VALUES:[Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 66
    .line 67
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 72
    .line 73
    new-instance v0, Lee0;

    .line 74
    .line 75
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 76
    .line 77
    .line 78
    sput-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->Companion:Lee0;

    .line 79
    .line 80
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
    iput p3, p0, Lcom/margelo/nitro/camera/DepthPixelFormat;->value:I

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
    sget-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/margelo/nitro/camera/DepthPixelFormat;
    .locals 1

    .line 1
    const-class v0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/margelo/nitro/camera/DepthPixelFormat;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/DepthPixelFormat;->$VALUES:[Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getValue()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/margelo/nitro/camera/DepthPixelFormat;->value:I

    .line 2
    .line 3
    return p0
.end method

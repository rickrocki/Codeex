.class public final enum Lcom/margelo/nitro/camera/TargetVideoPixelFormat;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/margelo/nitro/camera/TargetVideoPixelFormat;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

.field public static final Companion:Ldv2;

.field public static final enum NATIVE:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

.field public static final enum RGB:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

.field public static final enum YUV:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;


# instance fields
.field private final value:I


# direct methods
.method private static final synthetic $values()[Lcom/margelo/nitro/camera/TargetVideoPixelFormat;
    .locals 3

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->NATIVE:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 2
    .line 3
    sget-object v1, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->YUV:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 4
    .line 5
    sget-object v2, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->RGB:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 6
    .line 7
    filled-new-array {v0, v1, v2}, [Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 2
    .line 3
    const-string v1, "NATIVE"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->NATIVE:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 10
    .line 11
    new-instance v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 12
    .line 13
    const-string v1, "YUV"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->YUV:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 20
    .line 21
    new-instance v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 22
    .line 23
    const-string v1, "RGB"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->RGB:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 30
    .line 31
    invoke-static {}, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->$values()[Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    sput-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->$VALUES:[Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 36
    .line 37
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    sput-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 42
    .line 43
    new-instance v0, Ldv2;

    .line 44
    .line 45
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 46
    .line 47
    .line 48
    sput-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->Companion:Ldv2;

    .line 49
    .line 50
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
    iput p3, p0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->value:I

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
    sget-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/margelo/nitro/camera/TargetVideoPixelFormat;
    .locals 1

    .line 1
    const-class v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/margelo/nitro/camera/TargetVideoPixelFormat;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->$VALUES:[Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getValue()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/margelo/nitro/camera/TargetVideoPixelFormat;->value:I

    .line 2
    .line 3
    return p0
.end method

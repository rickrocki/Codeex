.class public final enum Lcom/facebook/yoga/YogaLogLevel;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/facebook/yoga/YogaLogLevel;",
        ">;"
    }
.end annotation


# static fields
.field public static final W:Lsc3;

.field public static final enum X:Lcom/facebook/yoga/YogaLogLevel;

.field public static final enum Y:Lcom/facebook/yoga/YogaLogLevel;

.field public static final enum Z:Lcom/facebook/yoga/YogaLogLevel;

.field public static final enum a0:Lcom/facebook/yoga/YogaLogLevel;

.field public static final enum b0:Lcom/facebook/yoga/YogaLogLevel;

.field public static final enum c0:Lcom/facebook/yoga/YogaLogLevel;

.field public static final synthetic d0:[Lcom/facebook/yoga/YogaLogLevel;


# direct methods
.method static constructor <clinit>()V
    .locals 8

    .line 1
    new-instance v0, Lcom/facebook/yoga/YogaLogLevel;

    .line 2
    .line 3
    const-string v1, "ERROR"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/facebook/yoga/YogaLogLevel;->X:Lcom/facebook/yoga/YogaLogLevel;

    .line 10
    .line 11
    new-instance v1, Lcom/facebook/yoga/YogaLogLevel;

    .line 12
    .line 13
    const-string v2, "WARN"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v1, v2, v3}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lcom/facebook/yoga/YogaLogLevel;->Y:Lcom/facebook/yoga/YogaLogLevel;

    .line 20
    .line 21
    new-instance v2, Lcom/facebook/yoga/YogaLogLevel;

    .line 22
    .line 23
    const-string v3, "INFO"

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v2, v3, v4}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v2, Lcom/facebook/yoga/YogaLogLevel;->Z:Lcom/facebook/yoga/YogaLogLevel;

    .line 30
    .line 31
    new-instance v3, Lcom/facebook/yoga/YogaLogLevel;

    .line 32
    .line 33
    const-string v4, "DEBUG"

    .line 34
    .line 35
    const/4 v5, 0x3

    .line 36
    invoke-direct {v3, v4, v5}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v3, Lcom/facebook/yoga/YogaLogLevel;->a0:Lcom/facebook/yoga/YogaLogLevel;

    .line 40
    .line 41
    new-instance v4, Lcom/facebook/yoga/YogaLogLevel;

    .line 42
    .line 43
    const-string v5, "VERBOSE"

    .line 44
    .line 45
    const/4 v6, 0x4

    .line 46
    invoke-direct {v4, v5, v6}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    sput-object v4, Lcom/facebook/yoga/YogaLogLevel;->b0:Lcom/facebook/yoga/YogaLogLevel;

    .line 50
    .line 51
    new-instance v5, Lcom/facebook/yoga/YogaLogLevel;

    .line 52
    .line 53
    const-string v6, "FATAL"

    .line 54
    .line 55
    const/4 v7, 0x5

    .line 56
    invoke-direct {v5, v6, v7}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 57
    .line 58
    .line 59
    sput-object v5, Lcom/facebook/yoga/YogaLogLevel;->c0:Lcom/facebook/yoga/YogaLogLevel;

    .line 60
    .line 61
    filled-new-array/range {v0 .. v5}, [Lcom/facebook/yoga/YogaLogLevel;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    sput-object v0, Lcom/facebook/yoga/YogaLogLevel;->d0:[Lcom/facebook/yoga/YogaLogLevel;

    .line 66
    .line 67
    new-instance v0, Lsc3;

    .line 68
    .line 69
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 70
    .line 71
    .line 72
    sput-object v0, Lcom/facebook/yoga/YogaLogLevel;->W:Lsc3;

    .line 73
    .line 74
    return-void
.end method

.method public static final fromInt(I)Lcom/facebook/yoga/YogaLogLevel;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/yoga/YogaLogLevel;->W:Lsc3;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lsc3;->fromInt(I)Lcom/facebook/yoga/YogaLogLevel;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/facebook/yoga/YogaLogLevel;
    .locals 1

    .line 1
    const-class v0, Lcom/facebook/yoga/YogaLogLevel;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaLogLevel;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/facebook/yoga/YogaLogLevel;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/yoga/YogaLogLevel;->d0:[Lcom/facebook/yoga/YogaLogLevel;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/facebook/yoga/YogaLogLevel;

    .line 8
    .line 9
    return-object v0
.end method

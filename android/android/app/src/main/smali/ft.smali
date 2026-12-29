.class public final enum Lft;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final enum W:Lft;

.field public static final enum X:Lft;

.field public static final enum Y:Lft;

.field public static final enum Z:Lft;

.field public static final enum a0:Lft;

.field public static final enum b0:Lft;

.field public static final enum c0:Lft;

.field public static final synthetic d0:[Lft;


# direct methods
.method static constructor <clinit>()V
    .locals 10

    .line 1
    new-instance v0, Lft;

    .line 2
    .line 3
    const-string v1, "RELEASED"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lft;->W:Lft;

    .line 10
    .line 11
    new-instance v1, Lft;

    .line 12
    .line 13
    const-string v2, "RELEASING"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v1, v2, v3}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lft;->X:Lft;

    .line 20
    .line 21
    new-instance v2, Lft;

    .line 22
    .line 23
    const-string v3, "CLOSED"

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v2, v3, v4}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v2, Lft;->Y:Lft;

    .line 30
    .line 31
    new-instance v3, Lft;

    .line 32
    .line 33
    const-string v4, "PENDING_OPEN"

    .line 34
    .line 35
    const/4 v5, 0x3

    .line 36
    invoke-direct {v3, v4, v5}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v3, Lft;->Z:Lft;

    .line 40
    .line 41
    new-instance v4, Lft;

    .line 42
    .line 43
    const-string v5, "CLOSING"

    .line 44
    .line 45
    const/4 v6, 0x4

    .line 46
    invoke-direct {v4, v5, v6}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    sput-object v4, Lft;->a0:Lft;

    .line 50
    .line 51
    new-instance v5, Lft;

    .line 52
    .line 53
    const-string v6, "OPENING"

    .line 54
    .line 55
    const/4 v7, 0x5

    .line 56
    invoke-direct {v5, v6, v7}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 57
    .line 58
    .line 59
    sput-object v5, Lft;->b0:Lft;

    .line 60
    .line 61
    new-instance v6, Lft;

    .line 62
    .line 63
    const-string v7, "OPEN"

    .line 64
    .line 65
    const/4 v8, 0x6

    .line 66
    invoke-direct {v6, v7, v8}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 67
    .line 68
    .line 69
    sput-object v6, Lft;->c0:Lft;

    .line 70
    .line 71
    new-instance v7, Lft;

    .line 72
    .line 73
    const-string v8, "CONFIGURED"

    .line 74
    .line 75
    const/4 v9, 0x7

    .line 76
    invoke-direct {v7, v8, v9}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 77
    .line 78
    .line 79
    filled-new-array/range {v0 .. v7}, [Lft;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    sput-object v0, Lft;->d0:[Lft;

    .line 84
    .line 85
    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lft;
    .locals 1

    .line 1
    const-class v0, Lft;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lft;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lft;
    .locals 1

    .line 1
    sget-object v0, Lft;->d0:[Lft;

    .line 2
    .line 3
    invoke-virtual {v0}, [Lft;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lft;

    .line 8
    .line 9
    return-object v0
.end method

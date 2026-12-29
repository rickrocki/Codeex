.class public final enum Lrc3;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final enum X:Lrc3;

.field public static final enum Y:Lrc3;

.field public static final enum Z:Lrc3;

.field public static final enum a0:Lrc3;

.field public static final enum b0:Lrc3;

.field public static final enum c0:Lrc3;

.field public static final synthetic d0:[Lrc3;


# instance fields
.field public final W:B


# direct methods
.method static constructor <clinit>()V
    .locals 12

    .line 1
    new-instance v0, Lrc3;

    .line 2
    .line 3
    const-string v1, "AUTO"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    new-instance v1, Lrc3;

    .line 10
    .line 11
    const-string v2, "FLEX_START"

    .line 12
    .line 13
    const/4 v3, 0x1

    .line 14
    invoke-direct {v1, v2, v3, v3}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 15
    .line 16
    .line 17
    sput-object v1, Lrc3;->X:Lrc3;

    .line 18
    .line 19
    new-instance v2, Lrc3;

    .line 20
    .line 21
    const-string v3, "CENTER"

    .line 22
    .line 23
    const/4 v4, 0x2

    .line 24
    invoke-direct {v2, v3, v4, v4}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 25
    .line 26
    .line 27
    sput-object v2, Lrc3;->Y:Lrc3;

    .line 28
    .line 29
    new-instance v3, Lrc3;

    .line 30
    .line 31
    const-string v4, "FLEX_END"

    .line 32
    .line 33
    const/4 v5, 0x3

    .line 34
    invoke-direct {v3, v4, v5, v5}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 35
    .line 36
    .line 37
    sput-object v3, Lrc3;->Z:Lrc3;

    .line 38
    .line 39
    new-instance v4, Lrc3;

    .line 40
    .line 41
    const-string v5, "SPACE_BETWEEN"

    .line 42
    .line 43
    const/4 v6, 0x4

    .line 44
    invoke-direct {v4, v5, v6, v6}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 45
    .line 46
    .line 47
    sput-object v4, Lrc3;->a0:Lrc3;

    .line 48
    .line 49
    new-instance v5, Lrc3;

    .line 50
    .line 51
    const-string v6, "SPACE_AROUND"

    .line 52
    .line 53
    const/4 v7, 0x5

    .line 54
    invoke-direct {v5, v6, v7, v7}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 55
    .line 56
    .line 57
    sput-object v5, Lrc3;->b0:Lrc3;

    .line 58
    .line 59
    new-instance v6, Lrc3;

    .line 60
    .line 61
    const-string v7, "SPACE_EVENLY"

    .line 62
    .line 63
    const/4 v8, 0x6

    .line 64
    invoke-direct {v6, v7, v8, v8}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 65
    .line 66
    .line 67
    sput-object v6, Lrc3;->c0:Lrc3;

    .line 68
    .line 69
    new-instance v7, Lrc3;

    .line 70
    .line 71
    const-string v8, "STRETCH"

    .line 72
    .line 73
    const/4 v9, 0x7

    .line 74
    invoke-direct {v7, v8, v9, v9}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 75
    .line 76
    .line 77
    new-instance v8, Lrc3;

    .line 78
    .line 79
    const-string v9, "START"

    .line 80
    .line 81
    const/16 v10, 0x8

    .line 82
    .line 83
    invoke-direct {v8, v9, v10, v10}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 84
    .line 85
    .line 86
    new-instance v9, Lrc3;

    .line 87
    .line 88
    const-string v10, "END"

    .line 89
    .line 90
    const/16 v11, 0x9

    .line 91
    .line 92
    invoke-direct {v9, v10, v11, v11}, Lrc3;-><init>(Ljava/lang/String;II)V

    .line 93
    .line 94
    .line 95
    filled-new-array/range {v0 .. v9}, [Lrc3;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    sput-object v0, Lrc3;->d0:[Lrc3;

    .line 100
    .line 101
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-byte p3, p0, Lrc3;->W:B

    .line 5
    .line 6
    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lrc3;
    .locals 1

    .line 1
    const-class v0, Lrc3;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lrc3;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lrc3;
    .locals 1

    .line 1
    sget-object v0, Lrc3;->d0:[Lrc3;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lrc3;

    .line 8
    .line 9
    return-object v0
.end method

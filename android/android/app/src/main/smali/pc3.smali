.class public final enum Lpc3;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final X:Lfw1;

.field public static final enum Y:Lpc3;

.field public static final enum Z:Lpc3;

.field public static final enum a0:Lpc3;

.field public static final enum b0:Lpc3;

.field public static final enum c0:Lpc3;

.field public static final enum d0:Lpc3;

.field public static final enum e0:Lpc3;

.field public static final enum f0:Lpc3;

.field public static final enum g0:Lpc3;

.field public static final synthetic h0:[Lpc3;


# instance fields
.field public final W:B


# direct methods
.method static constructor <clinit>()V
    .locals 11

    .line 1
    new-instance v0, Lpc3;

    .line 2
    .line 3
    const-string v1, "LEFT"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lpc3;->Y:Lpc3;

    .line 10
    .line 11
    new-instance v1, Lpc3;

    .line 12
    .line 13
    const-string v2, "TOP"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v1, v2, v3, v3}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lpc3;->Z:Lpc3;

    .line 20
    .line 21
    new-instance v2, Lpc3;

    .line 22
    .line 23
    const-string v3, "RIGHT"

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v2, v3, v4, v4}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v2, Lpc3;->a0:Lpc3;

    .line 30
    .line 31
    new-instance v3, Lpc3;

    .line 32
    .line 33
    const-string v4, "BOTTOM"

    .line 34
    .line 35
    const/4 v5, 0x3

    .line 36
    invoke-direct {v3, v4, v5, v5}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 37
    .line 38
    .line 39
    sput-object v3, Lpc3;->b0:Lpc3;

    .line 40
    .line 41
    new-instance v4, Lpc3;

    .line 42
    .line 43
    const-string v5, "START"

    .line 44
    .line 45
    const/4 v6, 0x4

    .line 46
    invoke-direct {v4, v5, v6, v6}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 47
    .line 48
    .line 49
    sput-object v4, Lpc3;->c0:Lpc3;

    .line 50
    .line 51
    new-instance v5, Lpc3;

    .line 52
    .line 53
    const-string v6, "END"

    .line 54
    .line 55
    const/4 v7, 0x5

    .line 56
    invoke-direct {v5, v6, v7, v7}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 57
    .line 58
    .line 59
    sput-object v5, Lpc3;->d0:Lpc3;

    .line 60
    .line 61
    new-instance v6, Lpc3;

    .line 62
    .line 63
    const-string v7, "HORIZONTAL"

    .line 64
    .line 65
    const/4 v8, 0x6

    .line 66
    invoke-direct {v6, v7, v8, v8}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 67
    .line 68
    .line 69
    sput-object v6, Lpc3;->e0:Lpc3;

    .line 70
    .line 71
    new-instance v7, Lpc3;

    .line 72
    .line 73
    const-string v8, "VERTICAL"

    .line 74
    .line 75
    const/4 v9, 0x7

    .line 76
    invoke-direct {v7, v8, v9, v9}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 77
    .line 78
    .line 79
    sput-object v7, Lpc3;->f0:Lpc3;

    .line 80
    .line 81
    new-instance v8, Lpc3;

    .line 82
    .line 83
    const-string v9, "ALL"

    .line 84
    .line 85
    const/16 v10, 0x8

    .line 86
    .line 87
    invoke-direct {v8, v9, v10, v10}, Lpc3;-><init>(Ljava/lang/String;II)V

    .line 88
    .line 89
    .line 90
    sput-object v8, Lpc3;->g0:Lpc3;

    .line 91
    .line 92
    filled-new-array/range {v0 .. v8}, [Lpc3;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    sput-object v0, Lpc3;->h0:[Lpc3;

    .line 97
    .line 98
    new-instance v0, Lfw1;

    .line 99
    .line 100
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 101
    .line 102
    .line 103
    sput-object v0, Lpc3;->X:Lfw1;

    .line 104
    .line 105
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-byte p3, p0, Lpc3;->W:B

    .line 5
    .line 6
    return-void
.end method

.method public static final a(I)Lpc3;
    .locals 1

    .line 1
    sget-object v0, Lpc3;->X:Lfw1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    packed-switch p0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    const-string v0, "Unknown enum value: "

    .line 10
    .line 11
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return-object p0

    .line 20
    :pswitch_0
    sget-object p0, Lpc3;->g0:Lpc3;

    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_1
    sget-object p0, Lpc3;->f0:Lpc3;

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_2
    sget-object p0, Lpc3;->e0:Lpc3;

    .line 27
    .line 28
    return-object p0

    .line 29
    :pswitch_3
    sget-object p0, Lpc3;->d0:Lpc3;

    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_4
    sget-object p0, Lpc3;->c0:Lpc3;

    .line 33
    .line 34
    return-object p0

    .line 35
    :pswitch_5
    sget-object p0, Lpc3;->b0:Lpc3;

    .line 36
    .line 37
    return-object p0

    .line 38
    :pswitch_6
    sget-object p0, Lpc3;->a0:Lpc3;

    .line 39
    .line 40
    return-object p0

    .line 41
    :pswitch_7
    sget-object p0, Lpc3;->Z:Lpc3;

    .line 42
    .line 43
    return-object p0

    .line 44
    :pswitch_8
    sget-object p0, Lpc3;->Y:Lpc3;

    .line 45
    .line 46
    return-object p0

    .line 47
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static valueOf(Ljava/lang/String;)Lpc3;
    .locals 1

    .line 1
    const-class v0, Lpc3;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lpc3;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lpc3;
    .locals 1

    .line 1
    sget-object v0, Lpc3;->h0:[Lpc3;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lpc3;

    .line 8
    .line 9
    return-object v0
.end method

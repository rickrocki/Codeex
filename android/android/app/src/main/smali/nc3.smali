.class public final enum Lnc3;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final X:Lew1;

.field public static final enum Y:Lnc3;

.field public static final enum Z:Lnc3;

.field public static final enum a0:Lnc3;

.field public static final synthetic b0:[Lnc3;


# instance fields
.field public final W:B


# direct methods
.method static constructor <clinit>()V
    .locals 5

    .line 1
    new-instance v0, Lnc3;

    .line 2
    .line 3
    const-string v1, "INHERIT"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lnc3;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lnc3;->Y:Lnc3;

    .line 10
    .line 11
    new-instance v1, Lnc3;

    .line 12
    .line 13
    const-string v2, "LTR"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v1, v2, v3, v3}, Lnc3;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lnc3;->Z:Lnc3;

    .line 20
    .line 21
    new-instance v2, Lnc3;

    .line 22
    .line 23
    const-string v3, "RTL"

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v2, v3, v4, v4}, Lnc3;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v2, Lnc3;->a0:Lnc3;

    .line 30
    .line 31
    filled-new-array {v0, v1, v2}, [Lnc3;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    sput-object v0, Lnc3;->b0:[Lnc3;

    .line 36
    .line 37
    new-instance v0, Lew1;

    .line 38
    .line 39
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 40
    .line 41
    .line 42
    sput-object v0, Lnc3;->X:Lew1;

    .line 43
    .line 44
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-byte p3, p0, Lnc3;->W:B

    .line 5
    .line 6
    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lnc3;
    .locals 1

    .line 1
    const-class v0, Lnc3;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lnc3;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lnc3;
    .locals 1

    .line 1
    sget-object v0, Lnc3;->b0:[Lnc3;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lnc3;

    .line 8
    .line 9
    return-object v0
.end method

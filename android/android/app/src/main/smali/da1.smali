.class public final enum Lda1;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final enum W:Lda1;

.field public static final enum X:Lda1;

.field public static final enum Y:Lda1;

.field public static final enum Z:Lda1;

.field public static final enum a0:Lda1;

.field public static final synthetic b0:[Lda1;


# direct methods
.method static constructor <clinit>()V
    .locals 7

    .line 1
    new-instance v0, Lda1;

    .line 2
    .line 3
    const-string v1, "BASE"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lda1;->W:Lda1;

    .line 10
    .line 11
    new-instance v1, Lda1;

    .line 12
    .line 13
    const-string v2, "ACCENT"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v1, v2, v3}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lda1;->X:Lda1;

    .line 20
    .line 21
    new-instance v2, Lda1;

    .line 22
    .line 23
    const-string v3, "CASE"

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v2, v3, v4}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v2, Lda1;->Y:Lda1;

    .line 30
    .line 31
    new-instance v3, Lda1;

    .line 32
    .line 33
    const-string v4, "VARIANT"

    .line 34
    .line 35
    const/4 v5, 0x3

    .line 36
    invoke-direct {v3, v4, v5}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v3, Lda1;->Z:Lda1;

    .line 40
    .line 41
    new-instance v4, Lda1;

    .line 42
    .line 43
    const-string v5, "LOCALE"

    .line 44
    .line 45
    const/4 v6, 0x4

    .line 46
    invoke-direct {v4, v5, v6}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    sput-object v4, Lda1;->a0:Lda1;

    .line 50
    .line 51
    filled-new-array {v0, v1, v2, v3, v4}, [Lda1;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    sput-object v0, Lda1;->b0:[Lda1;

    .line 56
    .line 57
    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lda1;
    .locals 1

    .line 1
    const-class v0, Lda1;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lda1;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lda1;
    .locals 1

    .line 1
    sget-object v0, Lda1;->b0:[Lda1;

    .line 2
    .line 3
    invoke-virtual {v0}, [Lda1;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lda1;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_4

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    if-eq p0, v0, :cond_3

    .line 9
    .line 10
    const/4 v0, 0x2

    .line 11
    if-eq p0, v0, :cond_2

    .line 12
    .line 13
    const/4 v0, 0x3

    .line 14
    if-eq p0, v0, :cond_1

    .line 15
    .line 16
    const/4 v0, 0x4

    .line 17
    if-ne p0, v0, :cond_0

    .line 18
    .line 19
    const-string p0, ""

    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_0
    invoke-static {}, Lp42;->a()V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0

    .line 27
    :cond_1
    const-string p0, "variant"

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_2
    const-string p0, "case"

    .line 31
    .line 32
    return-object p0

    .line 33
    :cond_3
    const-string p0, "accent"

    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_4
    const-string p0, "base"

    .line 37
    .line 38
    return-object p0
.end method

.class public abstract Lld2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final Companion:Lkd2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lkd2;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lld2;->Companion:Lkd2;

    .line 7
    .line 8
    return-void
.end method

.method public static final create(Lfm;Lhq1;)Lld2;
    .locals 2

    sget-object v0, Lld2;->Companion:Lkd2;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    new-instance v0, Lid2;

    const/4 v1, 0x1

    invoke-direct {v0, p0, p1, v1}, Lid2;-><init>(Ljava/lang/Object;Lhq1;B)V

    return-object v0
.end method

.method public static final create(Lhq1;Lfm;)Lld2;
    .locals 2

    sget-object v0, Lld2;->Companion:Lkd2;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    new-instance v0, Lid2;

    const/4 v1, 0x1

    invoke-direct {v0, p1, p0, v1}, Lid2;-><init>(Ljava/lang/Object;Lhq1;B)V

    return-object v0
.end method

.method public static final create(Lhq1;Ljava/io/File;)Lld2;
    .locals 2

    .line 1
    sget-object v0, Lld2;->Companion:Lkd2;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    new-instance v0, Lid2;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    invoke-direct {v0, p1, p0, v1}, Lid2;-><init>(Ljava/lang/Object;Lhq1;B)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method

.method public static final create(Lhq1;Ljava/lang/String;)Lld2;
    .locals 1

    sget-object v0, Lld2;->Companion:Lkd2;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    invoke-static {p1, p0}, Lkd2;->a(Ljava/lang/String;Lhq1;)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lhq1;[B)Lld2;
    .locals 3

    .line 16
    sget-object v0, Lld2;->Companion:Lkd2;

    const/4 v1, 0x0

    const/16 v2, 0xc

    invoke-static {v0, p0, p1, v1, v2}, Lkd2;->c(Lkd2;Lhq1;[BII)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lhq1;[BI)Lld2;
    .locals 2

    .line 17
    sget-object v0, Lld2;->Companion:Lkd2;

    const/16 v1, 0x8

    invoke-static {v0, p0, p1, p2, v1}, Lkd2;->c(Lkd2;Lhq1;[BII)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lhq1;[BII)Lld2;
    .locals 1

    sget-object v0, Lld2;->Companion:Lkd2;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    invoke-static {p1, p0, p2, p3}, Lkd2;->b([BLhq1;II)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Ljava/io/File;Lhq1;)Lld2;
    .locals 2

    sget-object v0, Lld2;->Companion:Lkd2;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    new-instance v0, Lid2;

    const/4 v1, 0x0

    invoke-direct {v0, p0, p1, v1}, Lid2;-><init>(Ljava/lang/Object;Lhq1;B)V

    return-object v0
.end method

.method public static final create(Ljava/lang/String;Lhq1;)Lld2;
    .locals 1

    .line 18
    sget-object v0, Lld2;->Companion:Lkd2;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {p0, p1}, Lkd2;->a(Ljava/lang/String;Lhq1;)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create([B)Lld2;
    .locals 4

    .line 19
    sget-object v0, Lld2;->Companion:Lkd2;

    const/4 v1, 0x0

    const/4 v2, 0x7

    const/4 v3, 0x0

    invoke-static {v0, p0, v3, v1, v2}, Lkd2;->d(Lkd2;[BLhq1;II)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create([BLhq1;)Lld2;
    .locals 3

    .line 20
    sget-object v0, Lld2;->Companion:Lkd2;

    const/4 v1, 0x0

    const/4 v2, 0x6

    invoke-static {v0, p0, p1, v1, v2}, Lkd2;->d(Lkd2;[BLhq1;II)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create([BLhq1;I)Lld2;
    .locals 2

    .line 21
    sget-object v0, Lld2;->Companion:Lkd2;

    const/4 v1, 0x4

    invoke-static {v0, p0, p1, p2, v1}, Lkd2;->d(Lkd2;[BLhq1;II)Ljd2;

    move-result-object p0

    return-object p0
.end method

.method public static final create([BLhq1;II)Lld2;
    .locals 1

    .line 22
    sget-object v0, Lld2;->Companion:Lkd2;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {p0, p1, p2, p3}, Lkd2;->b([BLhq1;II)Ljd2;

    move-result-object p0

    return-object p0
.end method


# virtual methods
.method public abstract contentLength()J
.end method

.method public abstract contentType()Lhq1;
.end method

.method public isDuplex()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public isOneShot()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public abstract writeTo(Lsl;)V
.end method

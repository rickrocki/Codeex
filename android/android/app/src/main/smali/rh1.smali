.class public abstract Lrh1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final d:Lqh1;


# instance fields
.field public final a:Lr7;

.field public final b:Lhw1;

.field public final c:La93;


# direct methods
.method static constructor <clinit>()V
    .locals 8

    .line 1
    new-instance v0, Lqh1;

    .line 2
    .line 3
    new-instance v1, Lr7;

    .line 4
    .line 5
    const/4 v6, 0x1

    .line 6
    sget-object v7, Lg10;->W:Lg10;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    const/4 v3, 0x1

    .line 10
    const-string v4, "    "

    .line 11
    .line 12
    const-string v5, "type"

    .line 13
    .line 14
    invoke-direct/range {v1 .. v7}, Lr7;-><init>(ZZLjava/lang/String;Ljava/lang/String;ZLg10;)V

    .line 15
    .line 16
    .line 17
    sget-object v2, Lti3;->a:Lhw1;

    .line 18
    .line 19
    invoke-direct {v0, v1, v2}, Lrh1;-><init>(Lr7;Lhw1;)V

    .line 20
    .line 21
    .line 22
    sput-object v0, Lrh1;->d:Lqh1;

    .line 23
    .line 24
    return-void
.end method

.method public constructor <init>(Lr7;Lhw1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lrh1;->a:Lr7;

    .line 5
    .line 6
    iput-object p2, p0, Lrh1;->b:Lhw1;

    .line 7
    .line 8
    new-instance p1, La93;

    .line 9
    .line 10
    const/16 p2, 0xc

    .line 11
    .line 12
    invoke-direct {p1, p2}, La93;-><init>(B)V

    .line 13
    .line 14
    .line 15
    iput-object p1, p0, Lrh1;->c:La93;

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final a(Lrj1;Ljava/lang/String;)Ljava/lang/Object;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v3, Lhx;

    .line 5
    .line 6
    invoke-direct {v3, p2}, Lhx;-><init>(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    new-instance v0, Llq2;

    .line 10
    .line 11
    invoke-interface {p1}, Lrj1;->getDescriptor()Lak2;

    .line 12
    .line 13
    .line 14
    move-result-object v4

    .line 15
    const/4 v5, 0x0

    .line 16
    sget-object v2, Lhc3;->Y:Lhc3;

    .line 17
    .line 18
    move-object v1, p0

    .line 19
    invoke-direct/range {v0 .. v5}, Llq2;-><init>(Lrh1;Lhc3;Lhx;Lak2;Lou0;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0, p1}, Llq2;->B(Lrj1;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-virtual {v3}, Lhx;->k()B

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    const/16 v0, 0xa

    .line 31
    .line 32
    if-ne p1, v0, :cond_0

    .line 33
    .line 34
    return-object p0

    .line 35
    :cond_0
    new-instance p0, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string p1, "Expected EOF after parsing, but had "

    .line 38
    .line 39
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    iget p1, v3, Lhx;->X:I

    .line 43
    .line 44
    add-int/lit8 p1, p1, -0x1

    .line 45
    .line 46
    invoke-virtual {p2, p1}, Ljava/lang/String;->charAt(I)C

    .line 47
    .line 48
    .line 49
    move-result p1

    .line 50
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p1, " instead"

    .line 54
    .line 55
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    const/4 p1, 0x0

    .line 63
    const/4 p2, 0x6

    .line 64
    const/4 v0, 0x0

    .line 65
    invoke-static {v3, p0, p1, v0, p2}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 66
    .line 67
    .line 68
    throw v0
.end method

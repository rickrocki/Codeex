.class public final La13;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrj1;


# static fields
.field public static final a:La13;

.field public static final b:Lue1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, La13;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, La13;->a:La13;

    .line 7
    .line 8
    const-string v0, "kotlin.ULong"

    .line 9
    .line 10
    sget-object v1, Lho1;->a:Lho1;

    .line 11
    .line 12
    invoke-static {v1, v0}, Lc03;->a(Lrj1;Ljava/lang/String;)Lue1;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    sput-object v0, La13;->b:Lue1;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final deserialize(Leb0;)Ljava/lang/Object;
    .locals 1

    .line 1
    sget-object p0, La13;->b:Lue1;

    .line 2
    .line 3
    invoke-interface {p1, p0}, Leb0;->n(Lak2;)Leb0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Leb0;->s()J

    .line 8
    .line 9
    .line 10
    move-result-wide p0

    .line 11
    new-instance v0, Lw03;

    .line 12
    .line 13
    invoke-direct {v0, p0, p1}, Lw03;-><init>(J)V

    .line 14
    .line 15
    .line 16
    return-object v0
.end method

.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, La13;->b:Lue1;

    .line 2
    .line 3
    return-object p0
.end method

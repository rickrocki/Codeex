.class public final Lxi1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrj1;


# static fields
.field public static final a:Lxi1;

.field public static final b:Lwi1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lxi1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lxi1;->a:Lxi1;

    .line 7
    .line 8
    sget-object v0, Lwi1;->b:Lwi1;

    .line 9
    .line 10
    sput-object v0, Lxi1;->b:Lwi1;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final deserialize(Leb0;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-static {p1}, Lai3;->a(Leb0;)Lci1;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lvi1;

    .line 5
    .line 6
    sget-object v0, Lpq2;->a:Lpq2;

    .line 7
    .line 8
    sget-object v0, Lki1;->a:Lki1;

    .line 9
    .line 10
    new-instance v0, Lul1;

    .line 11
    .line 12
    invoke-direct {v0}, Lul1;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, p1}, Lk;->c(Leb0;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    check-cast p1, Ljava/util/Map;

    .line 20
    .line 21
    invoke-direct {p0, p1}, Lvi1;-><init>(Ljava/util/Map;)V

    .line 22
    .line 23
    .line 24
    return-object p0
.end method

.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lxi1;->b:Lwi1;

    .line 2
    .line 3
    return-object p0
.end method

.class public final Lki1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrj1;


# static fields
.field public static final a:Lki1;

.field public static final b:Lbk2;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lki1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lki1;->a:Lki1;

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    new-array v0, v0, [Lak2;

    .line 10
    .line 11
    new-instance v1, Lcf1;

    .line 12
    .line 13
    const/4 v2, 0x3

    .line 14
    invoke-direct {v1, v2}, Lcf1;-><init>(B)V

    .line 15
    .line 16
    .line 17
    const-string v2, "kotlinx.serialization.json.JsonElement"

    .line 18
    .line 19
    sget-object v3, Li32;->b:Li32;

    .line 20
    .line 21
    invoke-static {v2, v3, v0, v1}, Llx3;->a(Ljava/lang/String;Lmx3;[Lak2;Lkotlin/jvm/functions/Function1;)Lbk2;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    sput-object v0, Lki1;->b:Lbk2;

    .line 26
    .line 27
    return-void
.end method


# virtual methods
.method public final deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p1}, Lai3;->a(Leb0;)Lci1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Lci1;->g()Lgi1;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lki1;->b:Lbk2;

    .line 2
    .line 3
    return-object p0
.end method

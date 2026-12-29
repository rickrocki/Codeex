.class public final Leh0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrj1;


# static fields
.field public static final a:Leh0;

.field public static final b:Lo52;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Leh0;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Leh0;->a:Leh0;

    .line 7
    .line 8
    new-instance v0, Lo52;

    .line 9
    .line 10
    const-string v1, "kotlin.Double"

    .line 11
    .line 12
    sget-object v2, Ln52;->e:Ln52;

    .line 13
    .line 14
    invoke-direct {v0, v1, v2}, Lo52;-><init>(Ljava/lang/String;Ln52;)V

    .line 15
    .line 16
    .line 17
    sput-object v0, Leh0;->b:Lo52;

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-interface {p1}, Leb0;->A()D

    .line 2
    .line 3
    .line 4
    move-result-wide p0

    .line 5
    invoke-static {p0, p1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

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
    sget-object p0, Leh0;->b:Lo52;

    .line 2
    .line 3
    return-object p0
.end method

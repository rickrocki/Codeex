.class final enum Lcom/horcrux/svg/TextProperties$FontVariantLigatures;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/horcrux/svg/TextProperties;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x4018
    name = "FontVariantLigatures"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/horcrux/svg/TextProperties$FontVariantLigatures;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $VALUES:[Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

.field public static final enum none:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

.field public static final enum normal:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;


# direct methods
.method private static synthetic $values()[Lcom/horcrux/svg/TextProperties$FontVariantLigatures;
    .locals 2

    .line 1
    sget-object v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->normal:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 2
    .line 3
    sget-object v1, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->none:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 4
    .line 5
    filled-new-array {v0, v1}, [Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 2
    .line 3
    const-string v1, "normal"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->normal:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 10
    .line 11
    new-instance v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 12
    .line 13
    const-string v1, "none"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2}, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->none:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 20
    .line 21
    invoke-static {}, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->$values()[Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    sput-object v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->$VALUES:[Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 26
    .line 27
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;I)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/horcrux/svg/TextProperties$FontVariantLigatures;
    .locals 1

    .line 1
    const-class v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/horcrux/svg/TextProperties$FontVariantLigatures;
    .locals 1

    .line 1
    sget-object v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->$VALUES:[Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 2
    .line 3
    invoke-virtual {v0}, [Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 8
    .line 9
    return-object v0
.end method
